import {connectDB, connection} from '../../../config/database.js';
// app/api/expenses/route.js

export const GET = async ()=>{
    try {
        await connectDB(); 
       
        const [rows] = await connection.execute(
            'SELECT * FROM expenses ORDER BY date_spent DESC'
        );
        
        console.log('Données lues depuis la DB:', rows); 
        return new Response(
            JSON.stringify(rows),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
    } catch (error) {
        console.error("Erreur lors de la récupération des dépenses:", error);
        return new Response(
            JSON.stringify({message:"Erreur serveur interne lors de l'accès à la DB."}),
            {status:500}
        );
    }
}

export const POST = async (request) => {

    try {

        const data = await request.json(); 
        
        const description = data.description || '';
        const amount = data.amount;
        const category = data.category || 'Autre';
        const date_spent = data.date_spent || null; 
        
        if (!description || !amount || !date_spent) {
            return new Response(
                JSON.stringify({ message: "Les champs description, montant et date sont obligatoires." }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }
        

        await connectDB();
        
        
        const [result] = await connection.execute(
            'INSERT INTO expenses (description, amount, category, date_spent) VALUES (?, ?, ?, ?)', 
            [description, amount, category, date_spent] 
        );
        
        const newExpenses ={
            id: result.insertId,
            description: description,
            amount: amount,
            category: category,
            date_spent: date_spent,
            created_at: new Date().toISOString() 
            
        }
        console.log('ca a  reussi');
        
        return new Response(JSON.stringify(newExpenses), {status: 201, headers: { 'Content-Type': 'application/json' }});
        
    } catch (error) {
        
        console.error("Erreur lors de la création de la dépense:", error);
        return new Response(
            JSON.stringify({ message: "Erreur serveur interne lors de la création de la dépense." }),
            { status: 500, headers: { 'Content-Type': 'application/json' } });
    }
};