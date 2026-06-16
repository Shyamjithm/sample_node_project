import api from "./Api";

const expenseService = {

    addExpense: async (
        title,
        amount,
        category,
        type,
        date,
        userEmail
    ) => {

        try {

            const response = await api.post("/addexpense", {
                title,
                amount,
                category,
                type,
                date,
                userEmail
            });

            return response.data;

        } catch (err) {

            console.log(err);

            return err.response.data;

        }

    },
getExpenses: async (userEmail) => {

    try {

        const response = await api.get(`/getexpenses/${userEmail}`);

        return response.data;

    } catch (err) {

        console.log(err);

        return err.response.data;

    }

},

};

export default expenseService;