import jwt from "jsonwebtoken"

async function verifyUser(req, res, next) {
        const token = req.cookies.token;
        
          if (!token) {
            console.log("token not found")
            return res.status(401).json({
              message: "Unauthorised request",
            });
          }
        
          let decoded = null;
        
          try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
          } catch (err) {
            console.log("invalid token")
            return res.status(401).json({
              message: "Unauthorised request",
            });
          }

          req.user = decoded

          next()
}

export default verifyUser