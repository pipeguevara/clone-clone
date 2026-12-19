import { defineAction } from 'astro:actions';
import { z } from 'astro/zod';
import { saveSubscriber } from '../newsletter/services/Subscribre';

export const server = {
  newsletter: defineAction({
    input: z.object({
        email: z.string().email()
    }),
    async handler({ email }) {
        const { success, message } = await saveSubscriber(email);
        if (email==='123@gmail.com') {
            return { success: false, message: 'Email is incoorect' };
        }
        if (!success) {
            return { success: false, message: "faild subscribe" };

        }

        return { success: true, message: "subscribed successfully" };
        
    } 
  })
}