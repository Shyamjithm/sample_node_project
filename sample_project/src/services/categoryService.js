import api from "./Api";

const categoryService = {

    getCategories: async (user_id) => {

        try {

            const response = await api.get(
                `/getcategories/${user_id}`
            );

            return response.data;

        } catch (err) {

            console.log(err);

            return err.response.data;

        }

    }

};

export default categoryService;