const db = require('../config/db.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


exports.register = async (req, res) => {
        try{
                const {name, email, password} = req.body;

                if(!name || !email || !password) {
                        return res.status(400).json({message: 'All field are required'});
                }

                const [existing] = await db.query('SELECT *FROM users WHERE email = ?', [email]);
                if(existing.length > 0){
                        return res.status(400).json({message: 'User with this email already exist.'});
                }

                const salt = await bcrypt.genSalt(10);
                const hashedPassword = await bcrypt.hash(password, salt);

                const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
                const [result] = await db.query(query, [name, email, hashedPassword]);

                res.status(201).json({message: 'User registered successfully', userId: result.insertId});
        }catch(error) {
                res.status(500).json({message: 'Server error During registration', error:error.message});
        }
}


exports.login = async (req, res) => {
        try {
                const {email, password} = req.body;

                if(!email || !password){
                        return res.status(400).json({message: 'Email and password are required.'});
                }

                const [rows] = await db.query('SELECT *FROM users WHERE email = ?', [email]);
                
                if(!rows || rows.length === 0){
                        return res.status(400).json({message: 'Invalid credentials'});
                }

                const user = rows[0];

                const validPassword = await bcrypt.compare(password, user.password);
                
                if(!validPassword){
                        return res.status(400).json({message: 'Invalid Credentials'});
                }

                const token = jwt.sign(
                        {id: user.id, email: user.email, name: user.name},
                        process.env.JWT_SECRET || 'supersecretkey',
                        {expiresIn: '24h'}
                );

                res.status(200).json({message: 'Login successful',
                        token,
                        user: {id: user.id, name: user.name, email: user.email}
                });
        } catch (error) {
                res.status(500).json({message: 'Server error during login', error: error.message});
        }
};