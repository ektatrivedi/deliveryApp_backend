// loginDeliveryPartner.js

import { DeliveryPartner, Customer } from '../../models/user.js';
import jwt from 'jsonwebtoken';
//import bcrypt from 'bcrypt'; // only if passwords are hashed


// Token generator
const generateToken = (user) => {
  const accessToken = jwt.sign(
    { userId: user._id, role: user.role },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: '1d' }
  );

  const refreshToken = jwt.sign(
    { userId: user._id, role: user.role },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: '7d' }
  );

  return { accessToken, refreshToken };
};

export const loginCustomer = async (req, reply) => {
  try {
    const { phone } = req.body;

    if (!Customer) {
        customer = new Customer({ 
            phone,
            role: 'Customer',
            isActivated:true
         });
         await customer.save();

        }
    
    const { accessToken, refreshToken } = generateToken(customer);

    return reply.send({
      message: customer ? "Login Successful" : "Customer Created and Logged In",
      accessToken,
      refreshToken,
      customer,
    });

  } catch (error) {
    return reply.status(500).send({
      message: "Internal Server Error",
      error,
    });
  }
};



// Login Delivery Partner

export const loginDeliveryPartner = async (req, reply) => {
  try {
    const { email, password } = req.body;
    const deliveryPartner = await DeliveryPartner.findOne({ email });

    if (!deliveryPartner) {
      return reply.status(404).send({
        message: "Delivery Partner not found",
      });
    }

    const isMatch = password === deliveryPartner.password;

    if (!isMatch) {
      return reply.status(400).send({
        message: "Invalid credentials",
      });
    }

    // Generate tokens
    const { accessToken, refreshToken } = generateToken(deliveryPartner);

    return reply.send({
      message: "Login successful",
      accessToken,
      refreshToken,
      deliveryPartner,
    });

  } catch (error) {
    return reply.status(500).send({
      message: "Internal Server Error",
      error,
    });
  }
};

export const refreshToken = async (req, reply) => {
    const{ refreshToken } = req.body;
    if (!refreshToken) {
        return reply.status(400).send({ message: "Refresh token is required" });
}

    try {
        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
        let user;

        if (decoded.role === 'Customer') {
            user = await Customer.findById(decoded.userId);
        } else if (decoded.role === 'DeliveryPartner') {
            user = await DeliveryPartner.findById(decoded.userId);
    } else{
            return reply.status(403).send({ message: "Invalid role in token"}); 
    }
        if (!user) {
            return reply.status(403).send({ message: "User not found" });
        }
        const {accessToken, refreshToken: newRefreshToken} = generateToken(user);
        return reply.send({
            message: "Token refreshed successfully",
            accessToken,
            refreshToken: newRefreshToken,

        });
    }
    catch (error) {
    return reply.status(403).send({ message: "Invalid refresh token" });
    }

}

export const fetchUser =async (req, reply) => {
 try{
    const { userId, role } = req.user;
    let user;
    if (role === 'Customer') {
        user = await Customer.findById(userId);
 }   else if (role === 'DeliveryPartner') {
    user = await DeliveryPartner.findById(userIdd);
 } else {
    return reply.status(403).send({ message: "Invalid role" });
 }
  if(!user){
    return reply.status(404).send({ message: "User not found" });
  }
  }
  catch (error) {
    return reply.status(500).send({ message: "Internal Server Error", error });
  }
}