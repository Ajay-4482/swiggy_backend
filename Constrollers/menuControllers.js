const Menu = require("./../Model/menuModel");

// Create a new menu
exports.createMenu = async (req, res) => {
  try {
    const newMenu = await Menu.create(req.body);
    res.status(201).json({
      status: 'success',
      data: newMenu
    });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

// Get all menus
exports.getAllMenus = async (req, res) => {
  try {
    const menus = await Menu.find();
    res.status(200).json({
      status: 'success',
      results: menus.length,
      data: menus
    });
  } catch (err) {
    res.status(500).json({ status: 'fail', message: err.message });
  }
};

// Get menu by ID
exports.getMenuById = async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);
    if (!menu) {
      return res.status(404).json({ status: 'fail', message: 'Menu not found' });
    }
    res.status(200).json({ status: 'success', data: menu });
  } catch (err) {
    res.status(500).json({ status: 'fail', message: err.message });
  }
};

// Delete a menu
exports.deleteMenu = async (req, res) => {
  try {
    const menu = await Menu.findByIdAndDelete(req.params.id);
    if (!menu) {
      return res.status(404).json({ status: 'fail', message: 'Menu not found' });
    }
    res.status(204).json({ status: 'success', data: null });
  } catch (err) {
    res.status(500).json({ status: 'fail', message: err.message });
  }
};

// Add new section to a menu
exports.addMenuSection = async (req, res) => {
  try {
    const { title } = req.body;
    const menu = await Menu.findById(req.params.id);
    if (!menu) {
      return res.status(404).json({ status: 'fail', message: 'Menu not found' });
    }

    menu.sections.push({ title, items: [] });
    await menu.save();

    res.status(200).json({ status: 'success', data: menu });
  } catch (err) {
    res.status(500).json({ status: 'fail', message: err.message });
  }
};

// Add item to a section
exports.addItemToSection = async (req, res) => {
  try {
    const { sectionTitle, item } = req.body;
    const menu = await Menu.findById(req.params.id);
    if (!menu) {
      return res.status(404).json({ status: 'fail', message: 'Menu not found' });
    }

    const section = menu.sections.find(sec => sec.title === sectionTitle);
    if (!section) {
      return res.status(404).json({ status: 'fail', message: 'Section not found' });
    }

    section.items.push(item);
    await menu.save();

    res.status(200).json({ status: 'success', data: menu });
  } catch (err) {
    res.status(500).json({ status: 'fail', message: err.message });
  }
};
