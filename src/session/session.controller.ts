import { Controller, Post, Get, Delete, Param, Body, } from '@nestjs/common';
import { SessionService } from './session.service';

@Controller('session')
export class SessionController {
    constructor(private readonly sessionService: SessionService) {}

    @Post('init')
    initSession() {
        const sessionId = this.sessionService.createSession();
        return { sessionId };
    }

    @Post(':sessionId')
    updateSession(
        @Param('sessionId') sessionId: string,
        @Body() body: Record<string, any>,
    ) {
      const updated = this.sessionService.updateSession(sessionId, body)
      if (!updated) {
        return { error: 'Session not found'};
      }
      return updated;
    }

    @Get(':sessionId')
    getSession(@Param('sessionId') sessionId: string) {
        const session = this.sessionService.getSession(sessionId);
        if (!session) {
            return { error: 'Session not found' };
        }
        return session;
    }

    @Delete(':sessionId')
    deleteSession(@Param('sessionId') sessionId: string) {
        const deleted = this.sessionService.deleteSession(sessionId);
        if (!deleted) {
            return { error: 'Session not found' };
        }
        return deleted;
    }


}
