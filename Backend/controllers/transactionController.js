const db = require('../config/db.js');

exports.getAllTransaction = async (req, res) => {
        try {
                const userId = req.user.id;

                const [transactions] = await db.query(
                        'SELECT *FROM transactions WHERE user_id = ? ORDER BY date DESC, id DESC', [userId]
                );

                const [totals] = await db.query(
                        `SELECT
                        SUM(CASE WHEN type = 'income' THEN amount ELSE - END) AS totalIncome,
                        SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS totalExpense
                        FROM transactions WHERE user_id = ?`, [userId]
                );

                const totalIncome = parseFloat(totals[0].totalIncome || 0);
                const totalExpense = parseFloat(totals[0].totalExpense || 0);
                const netBalance = totalIncome - totalExpense;

                res.status(200).json({
                        summary: {totalIncome, totalExpense, netBalance},
                        transactions 
                });
        } catch (error) {
                res.status(500).json({Message: 'Error fetching transaction', error: error.Message});
        }
};


exports.addTransaction = async (req, res) => {
        try {
                const userId = req.user.id;
                const {title, amount, type, category, date} = req.body;

                if(!title || !amount || !type || !category || !date){
                        return res.status(400).json({Message: 'All fields are required'});
                }

                const query = 'INSERT INTO transactions(user_id, title, amount, type, category, date) VALUES (?, ?, ?, ?, ?, ?)';
                const [result] = await db.query(query, [userId, title, amount, type, category, date]);

                res.status(201).json({message: 'Transaction added Successfully!', id: result.insertId});
        } catch (error) {
                res.status(500).json({message: 'Error adding transaction!', error : error.message});
        }
};


exports.updateTransaction = async (req, res) => {
        try {
                const userId = req.user.id;
                const {id} = req.params;
                const {title, amount, type, category, date} = req.body;

                const query = `UPDATE transactions
                               SET title = ?, 
                               amount = ?,
                               type = ?,
                               category = ?,
                               date = ?
                               WHERE id = ? AND user_id = ?`;
                
                const [result] = await db.query(query, [title, amount, type, category, date, id, userId]);

                if(result.affectedRows === 0){
                        return res.status(404).json({message: 'Transaction not found or Unauthorized.'});
                }

                res.status(200).json({message: 'Transaction updated successfully!'});
        } catch (error) {
                res.status(500).json({message: 'Error updating transaction', error: error.message});
        }
};


exports.deleteTransaction = async (req, res) => {
        try {
                const userId = req.user.id;
                const {id} = req.params;

                const [result] =await db.query('DELETE FROM transactions WHERE id = ? and user_id = ?',[id, userId]);

                if(result.affectedRows === 0){
                        return res.status(404).json({message: 'Transaction not found or unathorized.'});                
                }
                
                res.status(200).json({message: 'Transaction deleted successfully.'});

        } catch (error) {
                res.status(500).json({message: 'Error deleting transaction', error: Error.message});
        }
};