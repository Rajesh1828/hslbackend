// import jwt from "jsonwebtoken";

// const verifyAdminToken = (req, res, next) => {

//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return res.status(403).json({ success: false, message: "No token provided" });
//   }

//    const token = authHeader.split(" ")[1].trim(); 

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // Check email and role
//     if (decoded.email !== process.env.ADMIN_EMAIL || decoded.role !== "admin") {
//       return res.status(403).json({ success: false, message: "Not authorized" });
//     }

//     req.admin = decoded;
//     next();
//   } catch (error) {
//     return res.status(401).json({ success: false, message: "Invalid or expired token" });
//   }


// };

// export { verifyAdminToken };



import jwt from "jsonwebtoken";


const adminAuth = async(req, res, next) => {
  try {
      const {token} = req.headers;
      if(!token){
        return res.json({success:false,message:"Not Authorized"})
      }
      const token_decode = jwt.verify(token,process.env.JWT_SECRET)
        if(token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
                  return res.json({success:false,message:"Not Authorized"})
        }
        next();
  } catch (error) {
     console.log(error);
     res.status(500).json({success:false,message:"Server Error"})
  }
}
 export default adminAuth