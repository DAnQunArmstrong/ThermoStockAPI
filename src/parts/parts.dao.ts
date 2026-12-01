import { OkPacket } from 'mysql';
import { execute } from '../services/mysql.connector';
import { Part } from './parts.model';
import { partQueries } from './parts.queries';

export const readParts = async () => {
    return execute<Part[]>(partQueries.readParts, []);
};

export const readPartsBySearch = async (search: string) => {
    const wildcard = `%${search}%`;
    return execute<Part[]>(partQueries.readPartsBySearch, [wildcard, wildcard, wildcard, wildcard]);
};

export const readPartById = async (partId: number) => {
    return execute<Part[]>(partQueries.readPartById, [partId]);
};

export const createPart = async (part: Part) => {
    return execute<OkPacket>(partQueries.createPart, [
        part.sku, part.part_name, part.category, part.manufacturer, part.quantity_in_stock,
        part.unit_price, part.bin_location, part.specifications, part.last_restocked, part.needs_reorder
    ]);
};

export const updatePart = async (part: Part) => {
    return execute<OkPacket>(partQueries.updatePart, [
        part.sku, part.part_name, part.category, part.manufacturer, part.quantity_in_stock,
        part.unit_price, part.bin_location, part.specifications, part.last_restocked, part.needs_reorder,
        part.part_id
    ]);
};

export const deletePart = async (partId: number) => {
    return execute<OkPacket>(partQueries.deletePart, [partId]);
};