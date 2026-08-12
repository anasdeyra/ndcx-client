import { ErrorReturn } from "./ErrorReturn";
import { QueueView } from "./QueueView";

/** Queue_ListReply */
export interface QueueListReply {
    /** errorReturn */
    errorReturn?: ErrorReturn;
    /** queueView */
    queueView?: QueueView;
}
