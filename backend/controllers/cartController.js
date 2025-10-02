import asyncHandler from "express-async-handler";
import { CartItems } from "../modals/cartModal.js";

// GET CART
export const getCart = asyncHandler(async (req, res) => {
  const items = await CartItems.find({ user: req.user._id }).populate("item");

  const formatted = items.map((ci) => ({
    _id: ci._id.toString(),
    item: ci.item,
    quantity: ci.quantity,
  }));
  res.json(formatted);
});

// ADD TO CART FUNTIONALITY
export const addToCart = asyncHandler(async (req, res) => {
  const { itemId, quantity } = req.body;

  if (!itemId || typeof quantity !== "number") {
    res.status(400);
    throw new Error("itemId and quantity are required");
  }

  let cartItems = await CartItems.findOne({ user: req.user._id, item: itemId });

  if (cartItems) {
    cartItems.quantity = Math.max(1, cartItems.quantity + quantity);

    if (cartItems.quantity < 1) {
      await cartItems.remove();
      return res.json({
        _id: cartItems._id.toString(),
        item: cartItems.item,
        quantity: 0,
      });
    }
    await cartItems.save();
    await cartItems.populate("item");
    return res.status(200).json({
      _id: cartItems._id.toString(),
      item: cartItems.item,
      quantity: cartItems.quantity,
    });
  }

  cartItems = await CartItems.create({
    user: req.user._id,
    item: itemId,
    quantity,
  });
  await cartItems.populate("item");
  res.status(201).json({
    _id: cartItems._id.toString(),
    item: cartItems.item,
    quantity: cartItems.quantity,
  });
});

// UPDATE CART
export const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;

  const cartItems = await CartItems.findOne({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!cartItems) {
    res.status(404);
    throw new Error("Cart item not found");
  }
  cartItems.quantity = Math.max(1, quantity);
  await cartItems.save();
  await cartItems.populate("item");
  res.json({
    _id: cartItems._id.toString(),
    item: cartItems.item,
    quantity: cartItems.quantity,
  });
});

// DELETE FUNTIONALITY
export const deleteCartItem = asyncHandler(async (req, res) => {
  const cartItems = await CartItems.findOne({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!cartItems) {
    res.status(404);
    throw new Error("Cart item not found");
  }
  await cartItems.deleteOne();
  res.json({ _id: req.params.id });
});

// CLEAR CART FUNTIONALITY
export const clearCart = asyncHandler(async (req, res) => {
  await CartItems.deleteMany({ user: req.user._id });
  res.json({ message: "Cart Cleared" });
});
