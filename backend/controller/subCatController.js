const cloudinary=require("../cloudinary");
const Subcategory=require("../models/subcategoryModel");
const Category = require("../models/categoryModel");

const createSubcategory = async (req, res) => {
  try {
    const { name, description, parentCategory } = req.body;

    // Validate required fields
    if (!name || !parentCategory || !req.files?.image) {
      return res.status(400).json({
        message: "Name, parent category and image are required",
      });
    }

    // Check parent category exists
    const category = await Category.findById(parentCategory);

    if (!category) {
      return res.status(404).json({
        message: "Parent category not found",
      });
    }

    // Generate slug
    const slug = name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    // Check duplicate slug
    const existingSubcategory = await Subcategory.findOne({ slug });

    if (existingSubcategory) {
      return res.status(409).json({
        message: "Subcategory with this name already exists",
      });
    }

    // Upload image to Cloudinary
    const result = await cloudinary.uploader.upload(
      req.files.image.tempFilePath,
      {
        folder: "subcategories",
      }
    );

    const subcategory = await Subcategory.create({
      name: name.trim(),
      slug,
      description,
      parentCategory,
      image: result.secure_url,
      public_id:result.public_id
    });

    return res.status(201).json({
      message: "Subcategory created successfully",
      subcategory,
    });
  } catch (error) {
    console.log(error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Subcategory slug already exists",
      });
    }

    return res.status(500).json({
      message: "Failed to create subcategory",
      error: error.message,
    });
  }
};

const ShowSubCategory = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const totalSubcategories = await Subcategory.countDocuments();

        const subcategory = await Subcategory.find()
            .sort({ createdAt: -1 })
            .populate("parentCategory", "name")
            .skip(skip)
            .limit(limit);

        res.status(200).send({
            subcategory,
            pagination: {
                totalSubcategories,
                currentPage: page,
                totalPages: Math.ceil(totalSubcategories / limit),
                limit
            },
            message: "Fetch all subcategories successfully"
        });
    }
    catch (error) {
        res.status(500).send({
            message: "Internal server error"
        });
    }
};
const updateSubcategory = async (req, res) => {
  try {
    const { name, description, parentCategory } = req.body;

    const subcategory = await Subcategory.findById(req.params.id);

    if (!subcategory) {
      return res.status(404).json({
        message: "Subcategory not found",
      });
    }

    subcategory.name = name;
    subcategory.description = description;
    subcategory.parentCategory = parentCategory;

    // Update image only if a new image was uploaded
    if (req.files?.image) {
      const result = await cloudinary.uploader.upload(
        req.files.image.tempFilePath,
        { folder: "subcategories" }
      );

      subcategory.image = result.secure_url;
    }

    await subcategory.save();

    res.status(200).json({
      message: "Subcategory updated successfully",
      subcategory,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

async function viewSubCategory(req,res){
  try{
      const id=req.params.id;
      const subcategory=await Subcategory.findOne({_id:id}).populate("parentCategory");
      if(!subcategory){
        return res.send({message:"subcategory not found"})
      }
      res.send({subcategory:subcategory})
    }
    catch(error){
      console.log(error)
    res.status(500).send({error:error})
  }

}
const deleteSubCategory=async(req,res)=>{
  try{
    const id=req.params.id;
    const subcategory=await Subcategory.findById(id);
  
    if(!subcategory){
      return res.status(404).send({message:"subcategory not found"})
      
    }
      if (subcategory.public_id) {
          await cloudinary.uploader.destroy(subcategory.public_id);
        }
        await Subcategory.findByIdAndDelete(id);
    console.log(subcategory)
    res.status(200).send({message:"subcategory deleted sucessfully"})
  }
  catch(error){
    res.status(500).send({message:"internal server error"})
  }
}
const ShowSubCategoryByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    const subcategory = await Subcategory.find({
      parentCategory: categoryId,
    }).sort({ createdAt: -1 });

    res.status(200).send({
      subcategory,
      message: "Fetch subcategories successfully",
    });
  } catch (error) {
    res.status(500).send({
      message: "Internal server error",
    });
  }
};

const changeSubcategoryStatus = async (req, res) => {
  try {
     console.log("CHANGE SUBCATEGORY STATUS ROUTE HIT");
    const { id } = req.params;
  

    const subcategory = await Subcategory.findById(id);

    if (!subcategory) {
      return res.status(404).json({
        message: "Subcategory not found",
      });
    }

    subcategory.status =
      subcategory.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";

    await subcategory.save();

    res.status(200).json({
      message: "Subcategory status updated successfully",
      subcategory,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to update subcategory status",
      error: error.message,
    });
  }
};



const SearchSubcategory = async (req, res) => {
    try {
        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 5));
        const skip = (page - 1) * limit;

        const search = req.query.search || "";

        const filter = {
            name: {
                $regex: search,
                $options: "i"
            }
        };

        const [subcategory, totalSubcategories] = await Promise.all([
            Subcategory.find(filter)
                .populate("parentCategory", "name")
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),

            Subcategory.countDocuments(filter)
        ]);

        return res.status(200).json({
            success: true,
            subcategory,
            pagination: {
                totalSubcategories,
                totalPages: Math.ceil(totalSubcategories / limit),
                currentPage: page,
                limit
            },
            message: "Subcategories searched successfully"
        });

    } catch (error) {
        console.log("Search subcategory error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to search subcategories"
        });
    }
};


module.exports = {
  createSubcategory,ShowSubCategory,updateSubcategory,viewSubCategory,deleteSubCategory,ShowSubCategoryByCategory,changeSubcategoryStatus,SearchSubcategory
};
