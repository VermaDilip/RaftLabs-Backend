import Menu from '../models/menu.model.js';
import { STATUS_CODES } from '../constants/statusCodes.js';
import { MENU_MESSAGES } from '../constants/messages.js';

// *=============================================|| Menu Controller ||============================================* //

// *=============================================|| Get All Menus ||============================================* //
export const getAllMenus = async (req, res) => {
  try {
    const menus = await Menu.find({ isAvailable: true });
    res.status(STATUS_CODES.OK).json({
      success: true,
      message: MENU_MESSAGES.FETCH_SUCCESS,
      data: menus,
    });
  } catch (error) {
    res.status(STATUS_CODES.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: MENU_MESSAGES.FETCH_ERROR,
      error: error.message,
    });
  }
};

// *=============================================|| Get Menu By ID ||============================================* //
export const getMenuById = async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);
    if (!menu) {
      return res.status(STATUS_CODES.NOT_FOUND).json({
        success: false,
        message: MENU_MESSAGES.NOT_FOUND,
      });
    }
    res.status(STATUS_CODES.OK).json({
      success: true,
      message: MENU_MESSAGES.FETCH_SUCCESS,
      data: menu,
    });
  } catch (error) {
    res.status(STATUS_CODES.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: MENU_MESSAGES.FETCH_ERROR,
      error: error.message,
    });
  }
};

// *=============================================|| Create Menu ||============================================* //
export const createMenu = async (req, res) => {
  try {
    const menu = new Menu(req.body);
    const savedMenu = await menu.save();
    res.status(STATUS_CODES.CREATED).json({
      success: true,
      message: MENU_MESSAGES.CREATE_SUCCESS,
      data: savedMenu,
    });
  } catch (error) {
    res.status(STATUS_CODES.BAD_REQUEST).json({
      success: false,
      message: MENU_MESSAGES.CREATE_ERROR,
      error: error.message,
    });
  }
};

// *=============================================|| Update Menu ||============================================* //
export const updateMenu = async (req, res) => {
  try {
    const menu = await Menu.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!menu) {
      return res.status(STATUS_CODES.NOT_FOUND).json({
        success: false,
        message: MENU_MESSAGES.NOT_FOUND,
      });
    }
    res.status(STATUS_CODES.OK).json({
      success: true,
      message: MENU_MESSAGES.UPDATE_SUCCESS,
      data: menu,
    });
  } catch (error) {
    res.status(STATUS_CODES.BAD_REQUEST).json({
      success: false,
      message: MENU_MESSAGES.UPDATE_ERROR,
      error: error.message,
    });
  }
};

// *=============================================|| Delete Menu ||============================================* //
export const deleteMenu = async (req, res) => {
  try {
    const menu = await Menu.findByIdAndDelete(req.params.id);
    if (!menu) {
      return res.status(STATUS_CODES.NOT_FOUND).json({
        success: false,
        message: MENU_MESSAGES.NOT_FOUND,
      });
    }
    res.status(STATUS_CODES.OK).json({
      success: true,
      message: MENU_MESSAGES.DELETE_SUCCESS,
    });
  } catch (error) {
    res.status(STATUS_CODES.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: MENU_MESSAGES.DELETE_ERROR,
      error: error.message,
    });
  }
};