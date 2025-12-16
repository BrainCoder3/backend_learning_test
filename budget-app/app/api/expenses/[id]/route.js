

import { connectDB, connection } from '../../../../config/database.js';
export const PUT = async (request, { params }) => {
    try {
        const { id: expenseId } = await params;

        console.log(`Tentative de mise à jour de l'ID: ${expenseId}`);

        if (!expenseId || isNaN(Number(expenseId))) {
            return new Response(
                JSON.stringify({ message: "ID de dépense invalide ou manquant." }),
                { status: 400 }
            );
        }

        const data = await request.json();

        const description = data.description || '';
        const amount = data.amount;
        const category = data.category || 'Autre';
        const date_spent = data.date_spent || null;

        if (!description || amount === undefined || !date_spent) {
            return new Response(
                JSON.stringify({ message: "Description, montant et date sont obligatoires." }),
                { status: 400 }
            );
        }

        await connectDB();

        const [result] = await connection.execute(
            `UPDATE expenses SET 
                description = ?, 
                amount = ?, 
                category = ?, 
                date_spent = ?
             WHERE id = ?`,
            [description, amount, category, date_spent, expenseId]
        );

        if (result.affectedRows === 0) {
            return new Response(
                JSON.stringify({ message: "Dépense non trouvée." }),
                { status: 404 }
            );
        }

        return new Response(
            JSON.stringify({ message: `Dépense ${expenseId} mise à jour.` }),
            { status: 200 }
        );

    } catch (error) {
        console.error(error);
        return new Response(
            JSON.stringify({ message: "Erreur serveur." }),
            { status: 500 }
        );
    }
};
export const DELETE = async (request, { params }) => {
    try {
        const { id: expenseId } = await params;

        console.log(`Tentative de suppression de l'ID: ${expenseId}`);

        if (!expenseId || isNaN(Number(expenseId))) {
            return new Response(
                JSON.stringify({ message: "ID invalide." }),
                { status: 400 }
            );
        }

        await connectDB();

        const [result] = await connection.execute(
            'DELETE FROM expenses WHERE id = ?',
            [expenseId]
        );

        if (result.affectedRows === 0) {
            return new Response(
                JSON.stringify({ message: "Dépense non trouvée." }),
                { status: 404 }
            );
        }

        return  new Response(undefined, { status: 204 });


    } catch (error) {
        console.error(error);
        return new Response(
            JSON.stringify({ message: "Erreur serveur." }),
            { status: 500 }
        );
    }
};
