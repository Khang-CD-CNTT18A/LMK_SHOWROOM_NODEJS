const mongoose = require('mongoose');
const Task = require('../models/Task');

// GET /api/tasks
// Lấy danh sách và lọc công việc
exports.getTasks = async (req, res) => {
  try {
    const filter = {};

    if (req.query.status) {
      const allowedStatus = [
        'pending',
        'in_progress',
        'completed',
      ];

      if (!allowedStatus.includes(req.query.status)) {
        return res.status(400).json({
          success: false,
          message: 'Trạng thái không hợp lệ',
        });
      }

      filter.status = req.query.status;
    }

    if (req.query.priority) {
      const allowedPriority = ['low', 'medium', 'high'];

      if (!allowedPriority.includes(req.query.priority)) {
        return res.status(400).json({
          success: false,
          message: 'Mức độ ưu tiên không hợp lệ',
        });
      }

      filter.priority = req.query.priority;
    }

    const tasks = await Task.find(filter).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET /api/tasks/:id
// Xem chi tiết công việc
exports.getTaskById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không hợp lệ',
      });
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc',
      });
    }

    return res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// POST /api/tasks
// Thêm công việc
exports.createTask = async (req, res) => {
  try {
    const { title, description, dueDate, priority, status } =
      req.body;

    if (
      !title ||
      typeof title !== 'string' ||
      !title.trim() ||
      !dueDate
    ) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập tiêu đề và thời hạn hợp lệ',
      });
    }

    if (Number.isNaN(Date.parse(dueDate))) {
      return res.status(400).json({
        success: false,
        message: 'Thời hạn không hợp lệ',
      });
    }

    const allowedPriority = ['low', 'medium', 'high'];
    const allowedStatus = [
      'pending',
      'in_progress',
      'completed',
    ];

    if (
      priority !== undefined &&
      !allowedPriority.includes(priority)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Mức độ ưu tiên không hợp lệ',
      });
    }

    if (
      status !== undefined &&
      !allowedStatus.includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Trạng thái không hợp lệ',
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description,
      dueDate,
      priority,
      status,
    });

    return res.status(201).json({
      success: true,
      message: 'Thêm công việc thành công',
      data: task,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// PUT /api/tasks/:id
// Cập nhật công việc
exports.updateTask = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không hợp lệ',
      });
    }

    const allowedFields = [
      'title',
      'description',
      'dueDate',
      'priority',
      'status',
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Không có dữ liệu cập nhật',
      });
    }

    if (
      updates.title !== undefined &&
      (typeof updates.title !== 'string' ||
        !updates.title.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: 'Tiêu đề không được để trống',
      });
    }

    if (
      updates.dueDate !== undefined &&
      Number.isNaN(Date.parse(updates.dueDate))
    ) {
      return res.status(400).json({
        success: false,
        message: 'Thời hạn không hợp lệ',
      });
    }

    const allowedPriority = ['low', 'medium', 'high'];
    const allowedStatus = [
      'pending',
      'in_progress',
      'completed',
    ];

    if (
      updates.priority !== undefined &&
      !allowedPriority.includes(updates.priority)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Mức độ ưu tiên không hợp lệ',
      });
    }

    if (
      updates.status !== undefined &&
      !allowedStatus.includes(updates.status)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Trạng thái không hợp lệ',
      });
    }

    if (updates.title) {
      updates.title = updates.title.trim();
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Cập nhật công việc thành công',
      data: task,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE /api/tasks/:id
// Xóa công việc
exports.deleteTask = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không hợp lệ',
      });
    }

    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Xóa công việc thành công',
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};