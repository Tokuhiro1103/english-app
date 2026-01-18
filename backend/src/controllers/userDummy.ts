import type { Request, Response } from "express";

const users = [
    {first_name: "John", last_name: "Tanaka", id: 111},
    {first_name: "Tom", last_name: "Yamashita", id: 222}
];

const getAllUsers = async (req: Request, res: Response) => {
    res.json(users);
};

const getUserById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = users.find(u => u.id === parseInt(id as string));
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
};

const createUser = async (req: Request, res: Response) => {
    const { first_name, last_name } = req.body;
    const newUser = { first_name, last_name, id: users.length + 1 };
    users.push(newUser);
    res.status(201).json(newUser);
};

const updateUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { first_name, last_name } = req.body;
    const user = users.find(u => u.id === parseInt(id as string));
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    } else {
    user.first_name = first_name;
    user.last_name = last_name;
    res.json(user);
    }
};

const deleteUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = users.find(u => u.id === parseInt(id as string));
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    //users = users.filter(u => u.id !== parseInt(id as string));

    users.splice(users.indexOf(user), 1);
    res.json({ message: "User deleted" });
};

export default {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};