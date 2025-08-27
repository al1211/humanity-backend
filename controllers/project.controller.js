import Project from '../models/project.mode.js';


export const list = async (req, res) => {
const projects = await Project.find({ owner: req.user.id }).sort('-createdAt');
res.json({ projects });
};


export const create = async (req, res) => {
const { name, description } = req.body;
const project = await Project.create({ name, description, owner: req.user.id });
res.status(201).json({ project });
};


export const update = async (req, res) => {
const { id } = req.params;
const { name, description } = req.body;
const project = await Project.findOneAndUpdate(
{ _id: id, owner: req.user.id },
{ name, description },
{ new: true }
);
if (!project) return res.status(404).json({ message: 'Not found' });
res.json({ project });
};


export const remove = async (req, res) => {
const { id } = req.params;
const deleted = await Project.findOneAndDelete({ _id: id, owner: req.user.id });
if (!deleted) return res.status(404).json({ message: 'Not found' });
res.json({ message: 'Deleted' });
};