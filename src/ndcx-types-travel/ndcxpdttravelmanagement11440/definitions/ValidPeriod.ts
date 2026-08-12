import { Date } from "./Date";
import { DateTime } from "./DateTime";
import { TimeStamp } from "./TimeStamp";

/** ValidPeriod */
export interface ValidPeriod {
    /** Date */
    Date?: Date;
    /** DateTime */
    DateTime?: DateTime;
    /** TimeStamp */
    TimeStamp?: TimeStamp;
}
