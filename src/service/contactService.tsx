import { Contact } from "../interface";
import toolsManager from "../utils/nativeTools";

export class ContactService {
    constructor() {
    }
    async readContact() {
        try {
            const res = await toolsManager?.readJsonFromFile(`contact`)
            if (res) {
                const contract: Contact[] = JSON.parse(res)
                return contract
            }
            throw new Error('Read contract failed')
        } catch (error) {
            throw error
        }
    }
    async saveContact(contact: Contact[]) {
        try {
            await toolsManager?.writeJsonToFile(JSON.stringify(contact), `contact`)
        } catch (error) {
            throw error
        }
    }
}