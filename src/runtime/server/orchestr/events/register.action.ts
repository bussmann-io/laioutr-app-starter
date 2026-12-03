import { EventRegisterAction } from '../../../shared/tokens/events';
import { defineDemoAction } from '../../middleware/defineDemo';

export default defineDemoAction(EventRegisterAction, async ({ context, input }) => ({
  status: await context.demo.register(input.eventId, input.email),
}));
