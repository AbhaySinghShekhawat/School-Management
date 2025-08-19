let User = require('../Module/userModel');
let geocoder = require('../config/geocoder');

exports.createUser = async (req, res) => {
    try{
        let { username, address } = req.body;
        if(!username || !address ){
            return res.send({
                status: 0,
                message: 'Please provide all required fields: username, address',
            });
        }
        // Check if the user already exists
        let existingUser = await User.findOne({ username: username });
        if(existingUser){
            return res.send({
                status: 0,
                message: 'User with this username already exists'
            });
        }
        let geoRes = await geocoder.geocode(address);
        if(!geoRes || geoRes.length === 0){
            return res.send({   
                status: 0,
                message: 'Unable to geocode the address provided'
            });
        }
        // Create a new user
        let newUser = new User({
            username: username,
            address: address,
            latitude: geoRes[0].latitude,
            longitude: geoRes[0].longitude,
        });
        // Save the user to the database
        await newUser.save().then(() => {
            res.send({
                status: 1,
                message: 'User created successfully',
                user: newUser
            });
        }
        ).catch((err) => {
            console.log('Error in saving user:', err);
            res.send({  
                status: 0,
                message: 'Error in saving user',
                error: err.message
            });
        });

    }catch(err){
        console.log('Error in createUser:', err);
        res.send({
            status: 0,
            message: 'Error in creating user',
            error: err.message
        });
    }
}

exports.getLocationFromAddress = async (req,res)=>{
    try{
        let { address } = req.body;
        if(!address){
            return res.send({
                status: 0,
                message: 'Please provide an address'
            });
        }
        let geoRes = await geocoder.geocode(address);
        if(!geoRes || geoRes.length === 0){
            return res.send({
                status: 0,
                message: 'Unable to geocode the address provided'
            });
        }

    }catch(err){
        console.log('Error in getLocationFromAddress:', err);
        res.send({
            status: 0,
            message: 'Error in getting location from address',
            error: err.message
        });
    }
}

exports.getUser = async (req, res) => {
  try {
    let userId = req.params.userId;

    // अगर userId नहीं दिया तो सभी users return करो
    if (!userId) {
      let users = await User.find({}); // ✅ User model use किया
      return res.send({
        status: 1,
        message: 'All users fetched successfully',
        users: users
      });
    }

    // अगर userId दिया गया है → check करो
    let user = await User.findById(userId);
    if (!user) {
      return res.send({
        status: 0,
        message: 'User not found'
      });
    }

    // अगर मिला तो return करो
    res.send({
      status: 1,
      message: 'User fetched successfully',
      user: user
    });

  } catch (err) {
    console.log('Error in getUser:', err);
    res.send({
      status: 0,
      message: 'Error in fetching user',
      error: err.message
    });
  }
};
