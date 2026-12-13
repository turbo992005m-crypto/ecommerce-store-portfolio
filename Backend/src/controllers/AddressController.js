
const AddressService = require("../services/AddressService");

exports.create = async (req, res, next) => {
  try {
    const address = await AddressService.create(
      req.user.userId,
      req.validatedBody
    );

    res.status(201).json({
      message: "Address created successfully",
      data: address
    });
  } catch (error) {
    next(error);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const addresses = await AddressService.getAll(req.user.userId);

    res.json({ data: addresses });
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const address = await AddressService.getById(
      req.user.userId,
      req.params.id
    );

    res.json({ data: address });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const address = await AddressService.update(
      req.user.userId,
      req.params.id,
      req.validatedBody
    );

    res.json({
      message: "Address updated successfully",
      data: address
    });
  } catch (error) {
    next(error);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const result = await AddressService.remove(
      req.user.userId,
      req.params.id
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
};

exports.setDefault = async (req, res, next) => {
  try {
    const address = await AddressService.setDefault(
      req.user.userId,
      req.params.id
    );

    res.json({
      message: "Default address updated",
      data: address
    });
  } catch (error) {
    next(error);
  }
};