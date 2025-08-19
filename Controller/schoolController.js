let School = require('../Module/schoolModel');
let User = require("../Module/userModel");
let haversineDistance = require('../utils/distance');

exports.addSchool = async (req,res)=>{
    try{
        let{name , address, latitude, longitude} = req.body;
        if(!name || !address || latitude === undefined || longitude === undefined){
            return res.send({
                status:0,
                message:'Please provide all required fields: name, address, latitude, longitude', 
            })
        }
        let existingSchool = await School.findOne({name:name});
        if(existingSchool){
            return res.send({
                status:0,
                message:'School with this name already exists'
            })
        }
    
        let newSchool = new School ({
            name:name,
            address:address,
            latitude:latitude,
            longitude:longitude
        })
  
        await newSchool.save().then(()=>{
            res.send({
                status:1,
                message:'School added successfully',
                school:newSchool
            })
        }).catch((err)=>{
            console.log('Error in saving school:', err);
            res.send({
                status:0,
                message:'Error in saving school',
                error:err.message
            })
        })

    }catch(err){
        console.log('Error in addSchool:', err);
        res.send({
            status:0,
            message:'Error in adding school',
            error:err.message
        })
    }
}

exports.getSchools = async (req,res)=>{
    try{
        let userId = req.params.userId;;
        if (!userId) {
      let schools = await School.find({});
      return res.send({
        status: 1,
        message: "All schools fetched successfully",
        schools: schools,
      });
    }

        let user = await User.findById(userId);
        if(!user){
            return res.send({   
                status:0,
                message:'User not found'
            });
        }

        if(!user.latitude || !user.longitude){
            return res.send({
                status:0,
                message:'User location not available. Please provide latitude and longitude.'
            });
        }
        
        

        let schools = await School.find({});
        if(schools.length === 0){
            return res.send({
                status:0,
                message:'No schools found'
            })
        }
        
 
        let schoolsWithDistance = schools.map(school => {

        
          let  distance = haversineDistance(
               user.latitude,
                user.longitude,
                school.latitude,
                school.longitude
            );

            distance = Number(distance.toFixed(2));

            return {
                ...school._doc, 
                distance: distance 
            }
            ;
        });


        
        schoolsWithDistance.sort((a, b) => a.distance - b.distance);
        

        
        res.send({
            status:1,
            message:'Schools fetched successfully',
            user:{
                username: user.username,
                address: user.address,
                latitude: user.latitude,
                longitude: user.longitude
            },
            schools:schoolsWithDistance
        })

    }catch(err){
        console.log('Error in getSchools:', err);
        res.send({
            status:0,
            message:'Error in fetching schools',
            error:err.message
        })
    }
}