import { Request, RequestHandler, Response } from 'express';
import { Part } from './parts.model';
import * as PartDao from './parts.dao';
import { OkPacket } from 'mysql';

export const readParts: RequestHandler = async (req: Request, res: Response) => {
    try {
        let parts;
        const search = req.query.search as string;
        if (search) {
            parts = await PartDao.readPartsBySearch(search);
        } else {
            parts = await PartDao.readParts();
        }
        res.status(200).json(parts);
    } catch (error) {
        console.error('[parts.controller][readParts][Error] ', error);
        res.status(500).json({ message: 'There was an error when fetching parts' });
    }
};

export const readPartById: RequestHandler = async (req: Request, res: Response) => {
    try {
        const partId = parseInt(req.params.partId as string);
        if (Number.isNaN(partId)) {
            res.status(400).json({ message: 'Invalid partId parameter' });
            return;
        }
        const parts = await PartDao.readPartById(partId);
        if (parts.length === 0) {
            res.status(404).json({ message: `Part ${partId} not found` });
            return;
        }
        res.status(200).json(parts[0]);
    } catch (error) {
        console.error('[parts.controller][readPartById][Error] ', error);
        res.status(500).json({ message: 'There was an error when fetching the part' });
    }
};

export const createPart: RequestHandler = async (req: Request, res: Response) => {
    try {
        const okPacket: OkPacket = await PartDao.createPart(req.body);
        res.status(201).json(okPacket);
    } catch (error) {
        console.error('[parts.controller][createPart][Error] ', error);
        res.status(500).json({ message: 'There was an error when creating the part' });
    }
};

export const updatePart: RequestHandler = async (req: Request, res: Response) => {
    try {
        const partId = parseInt(req.params.partId as string);
        const part: Part = { ...req.body, part_id: partId };
        const okPacket: OkPacket = await PartDao.updatePart(part);
        res.status(200).json(okPacket);
    } catch (error) {
        console.error('[parts.controller][updatePart][Error] ', error);
        res.status(500).json({ message: 'There was an error when updating the part' });
    }
};

export const deletePart: RequestHandler = async (req: Request, res: Response) => {
    try {
        const partId = parseInt(req.params.partId as string);
        if (Number.isNaN(partId)) {
            res.status(400).json({ message: 'Invalid partId parameter' });
            return;
        }
        const response = await PartDao.deletePart(partId);
        res.status(200).json(response);
    } catch (error) {
        console.error('[parts.controller][deletePart][Error] ', error);
        res.status(500).json({ message: 'There was an error when deleting the part' });
    }
};