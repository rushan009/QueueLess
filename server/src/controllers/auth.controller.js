import User from "../models/user.model.js";
import Customer from "../models/customer.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const createUser = async (req, res) => {
    try {
        const { name, email, phone, password, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({
            name,
            email,
            phone,
            role,
            password: hashedPassword,
        });

        await user.save();

        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const [user, customer] = await Promise.all([
            User.findOne({ email }),
            Customer.findOne({ email }),
        ]);
        const accounts = [
            { account: user, accountType: "user" },
            { account: customer, accountType: "customer" },
        ];

        if (!user && !customer) {
            return res.status(404).json({ message: "Account not found" });
        }

        let authenticatedAccount;
        for (const candidate of accounts) {
            if (
                candidate.account &&
                await bcrypt.compare(password, candidate.account.password)
            ) {
                authenticatedAccount = candidate;
                break;
            }
        }

        if (!authenticatedAccount) {
            return res.status(401).json({ message: "Invalid password" });
        }

        const token = jwt.sign(
            {
                id: authenticatedAccount.account._id,
                accountType: authenticatedAccount.accountType,
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.status(200).json({ token });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const logout = (req, res) => {
    res.clearCookie("token");
    res.status(200).json({ message: "Logged out successfully" });
};

const createCustomer = async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const customer = new Customer({
            name,
            email,
            phone,
            password: hashedPassword,
        });

        await customer.save();

        res.status(201).json(customer);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export { createCustomer, createUser, login, logout };
