import Preference from "../models/preference.model.js";

import asyncHandler from "../utils/asyncHandler.js";

import { preferenceSchema } from "../validators/preference.validator.js";

export const getPreferences = asyncHandler(async (req, res) => {
  let preference = await Preference.findOne({
    userId: req.user.id,
  });

  if (!preference) {
    preference = await Preference.create({
      userId: req.user.id,
    });
  }

  res.json({
    success: true,
    data: preference,
  });
});

export const updatePreferences = asyncHandler(async (req, res) => {
  const body = preferenceSchema.parse(req.body);

  const preference = await Preference.findOneAndUpdate(
    {
      userId: req.user.id,
    },
    body,
    {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
    }
  );

  res.json({
    success: true,
    message: "Preferences updated successfully",
    data: preference,
  });
});
