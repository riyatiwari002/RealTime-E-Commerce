import userModel from "../models/User.js";
import orderModel from "../models/Order.js";
import { Parser } from "json2csv";
import fs from "fs";

const getAllUsers = async (req, res) => {
  try {
    const getAllUsers = await userModel.find();
    if (!getAllUsers || getAllUsers.length === 0) {
      return res.status(404).json({
        status: 404,
        message: "user not found",
      });
    }
    return res.status(200).json({
      status: 200,
      message: "fetched all users",
      getAllUsers: getAllUsers,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const changeUserStatus = async (req, res) => {
  try {
    const id = req.params.id;
    const { status } = req.body;
    const changeUserStatus = await userModel.findByIdAndUpdate(id, { status });
    if (!changeUserStatus) {
      return res.status(404).json({
        status: 404,
        message: "user not found",
      });
    }
    return res.status(200).json({
      status: 200,
      message: "User status changed",
      changeUserStatus: changeUserStatus,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};
const getSalesReport = async (req, res) => {
  try {
    //  Overall Summary
    const summary = await orderModel.aggregate([
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: "$totalAmount" },
          totalSalesQuantity: { $sum: { $sum: "$products.quantity" } },
        },
      },
    ]);

    //  Sales By Date (Daily)
   const  dailySales = await orderModel.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          totalRevenue: { $sum: "$totalAmount" },
          totalOrders: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Sales by Month
    const monthlySales = await orderModel.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%B-%Y", date: "$createdAt" } },
          totalRevenue: { $sum: "$totalAmount" },
          totalOrders: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    return res.status(200).json({
      status: 200,
      summary: summary[0] || {},
      dailySales,
      monthlySales,
    });
  } catch (error) {
   
    res.status(500).json({
      status: 500,
      message: "Failed to fetch sales report",
      error: error.message,
    });
  }
};

const downloadCsv = async (req, res) => {
  try {
    // Fetch fresh data
    const summary = await orderModel.aggregate([
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: "$totalAmount" },
          totalSalesQuantity: { $sum: { $sum: "$products.quantity" } },
        }
      }
    ]);

    const dailySales = await orderModel.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          totalRevenue: { $sum: "$totalAmount" },
          totalOrders: { $sum: 1 },
        },
      }
    ]);

    const monthlySales = await orderModel.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%B-%Y", date: "$createdAt" } },
          totalRevenue: { $sum: "$totalAmount" },
          totalOrders: { $sum: 1 },
        },
      }
    ]);

    // Now create CSV
    const summaryRow = [{
      reportType: "Summary",
      totalOrders: summary[0]?.totalOrders || 0,
      totalRevenue: summary[0]?.totalRevenue || 0,
      totalSalesQuantity: summary[0]?.totalSalesQuantity || 0
    }];

    const dailyRows = dailySales.map(d => ({
      reportType: "Daily Sales",
      date: d._id,
      totalOrders: d.totalOrders,
      totalRevenue: d.totalRevenue
    }));

    const monthlyRows = monthlySales.map(m => ({
      reportType: "Monthly Sales",
      month: m._id,
      totalOrders: m.totalOrders,
      totalRevenue: m.totalRevenue
    }));

    const finalReport = [...summaryRow, ...dailyRows, ...monthlyRows];

    const json2csvParser = new Parser();
    const csv = json2csvParser.parse(finalReport);

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=Reports.csv");
    res.status(200).send(csv);

  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Failed to download CSV",
      error: error.message,
    });
  }
};



export { getAllUsers, changeUserStatus, getSalesReport,downloadCsv };
