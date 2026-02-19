import { Injectable } from '@nestjs/common';

@Injectable()
export class SessionService {
    private sessions: Record<string, Record<string, any>> = {};

    private generateSessionId(): string {
        return Math.random().toString(36).substring(2, 10);
    }

    createSession(): string {
        const sessionId = this.generateSessionId();
        this.sessions[sessionId] = {};
        return sessionId;
    }

    getSession(sessionId: string): Record<string, any> | null {
        return this.sessions[sessionId] || null;
    }

    updateSession(sessionId: string, data: Record<string, any>): Record<string, any> | null {
        const session = this.sessions[sessionId];
        if (!session) return null;

        Object.assign(session, data);
        return session;
    }

    deleteSession(sessionId: string): Record<string, any> | null {
        const session = this.sessions[sessionId];
        if (!session) return null;

        delete this.sessions[sessionId];
        return session;
    }
}
