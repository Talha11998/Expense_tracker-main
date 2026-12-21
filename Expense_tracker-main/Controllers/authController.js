const User=require('../models/users');

const bcrypt = require('bcrypt')

const jwt = require('jsonwebtoken')

function isstringinvalid(string){
    if(string == undefined || string.length ===0){
        return true
    }
    else{
        return false
    }
}

exports.signup=async (req,res)=>{
    console.log(req.body);
    try{
    const { name, email, password } = req.body;
    console.log("req.body",req.body);
    console.log(name);
    if(isstringinvalid(name) || isstringinvalid(email) || isstringinvalid(password)){
        return res.status(400).json({err: "Bad parameters. Something is missing"})
    }
    const saltrounds = 10;
        const hash = await bcrypt.hash(password, saltrounds);

        await User.create({ name, email, password: hash });
        res.status(201).json({message: 'Successfully Created new User'});

}catch(err) {
    res.status(500).json(err);
}
}

const generateAccessToken = (id, name, ispremiumuser) => {
    return jwt.sign({ userId : id, name: name, ispremiumuser },process.env.SECRET_KEY);
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate input
    if (isstringinvalid(email) || isstringinvalid(password)) {
      return res.status(400).json({
        success: false,
        message: "Email or password is missing"
      });
    }

    // 2. Find user
    const user = await User.findOne({
      where: { email }
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // 3. Compare password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // 4. Generate JWT
    const token = generateAccessToken(
      user.id,
      user.name,
      user.ispremiumuser
    );

    // 5. Send response
    return res.status(200).json({
      success: true,
      message: "User logged in successfully",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        ispremiumuser: user.ispremiumuser
      }
    });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
