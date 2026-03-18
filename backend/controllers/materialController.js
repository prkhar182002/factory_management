const Material = require("../models/Material");

exports.addMaterial = async (req, res) => {
  try {
    const {
      materialName,
      circleSize,
      quantity,
      supplier,
      warehouseLocation,
      arrivalDate,
    } = req.body;

    if (
      !materialName ||
      !circleSize ||
      quantity === undefined ||
      !supplier ||
      !warehouseLocation ||
      !arrivalDate
    ) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const material = await Material.create({
      materialName,
      circleSize,
      quantity,
      supplier,
      warehouseLocation,
      arrivalDate,
    });

    return res.status(201).json(material);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Add material error:", error);
    return res.status(500).json({ message: "Server error while adding material." });
  }
};

exports.getAllMaterials = async (_req, res) => {
  try {
    const materials = await Material.find().sort({ arrivalDate: -1, createdAt: -1 });
    return res.json(materials);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Get materials error:", error);
    return res.status(500).json({ message: "Server error while fetching materials." });
  }
};

