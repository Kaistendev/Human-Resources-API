import {
  createContract,
  getAllContracts,
  getContractById,
  updateContract,
  deleteContract,
} from "../services/contract.service.js";
import { createContractSchema, updateContractSchema } from "../schemas/contract.schema.js"; // Import schemas
import { ZodError } from "zod"; // Import ZodError

export const createContractController = async (req, res) => {
  try {
    const validatedData = createContractSchema.parse(req.body); // Validate input
    const contract = await createContract(validatedData);
    res.status(201).json(contract);
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    res.status(500).json({ message: error.message });
  }
};

export const getAllContractsController = async (req, res) => {
  try {
    const contracts = await getAllContracts();
    res.status(200).json(contracts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getContractByIdController = async (req, res) => {
  try {
    const contract = await getContractById(req.params.id);
    if (!contract) {
      return res.status(404).json({ message: "Contract not found" });
    }
    res.status(200).json(contract);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateContractController = async (req, res) => {
  try {
    const validatedData = updateContractSchema.parse(req.body); // Validate input
    const contract = await updateContract(req.params.id, validatedData);
    if (!contract) {
      return res.status(404).json({ message: "Contract not found" });
    }
    res.status(200).json(contract);
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    res.status(500).json({ message: error.message });
  }
};

export const deleteContractController = async (req, res) => {
  try {
    const contract = await deleteContract(req.params.id);
    if (!contract) {
      return res.status(404).json({ message: "Contract not found" });
    }
    res.status(200).json(contract);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};