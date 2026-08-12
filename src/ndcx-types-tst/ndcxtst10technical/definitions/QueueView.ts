import { Agent } from "./Agent";
import { QueueNumber1 } from "./QueueNumber1";
import { CategoryDetails1 } from "./CategoryDetails1";
import { Date1 } from "./Date1";
import { PnrCount } from "./PnrCount";
import { Item } from "./Item";

/** queueView */
export interface QueueView {
    /** agent */
    agent?: Agent;
    /** queueNumber */
    queueNumber?: QueueNumber1;
    /** categoryDetails */
    categoryDetails?: CategoryDetails1;
    /** date */
    date?: Date1;
    /** pnrCount[] */
    pnrCount?: Array<PnrCount>;
    /** item[] */
    item?: Array<Item>;
}
