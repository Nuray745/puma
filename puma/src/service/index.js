import data from "../data/data.json";

export const getCategories = async () => {
  return data.categories;
};

export const getProduct = async () => {
  return data.products;
};

export const getUsers = async () => {
  return data.users;
};
