import api from "./Api";

const transactionService = {

    addTransaction: async (
        user_id,
        category_id,
        title,
        type,
        amount,
        date
    ) => {

        try {

            const response = await api.post(
                "/addtransaction",
                {
                    user_id,
                    category_id,
                    title,
                    type,
                    amount,
                    date
                }
            );

            return response.data;

        } catch (err) {

            console.log(err);

            return err.response.data;

        }

    },

    getTransactions: async (user_id) => {

    try {

        const response = await api.get(
            `/gettransactions/${user_id}`
        );

        return response.data;

    } catch (err) {

        console.log(err);

        return err.response.data;

    }

},

deleteTransaction: async (id) => {

    try {

        const response = await api.delete(
            `/deletetransaction/${id}`
        );

        return response.data;

    } catch (err) {

        console.log(err);

        return err.response.data;

    }

},

updateTransaction: async (id,data)=>{

    try{

        const response =
        await api.put(

            `/updatetransaction/${id}`,

            data

        );

        return response.data;

    }

    catch(err){

        return err.response.data;

    }

},

};

export default transactionService;