import { BeginDateTime } from "./BeginDateTime";
import { Frequency } from "./Frequency";

/**
 * timeTableDate
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface TimeTableDate {
    /** beginDateTime */
    beginDateTime?: BeginDateTime;
    /** endDateTime */
    endDateTime?: BeginDateTime;
    /** frequency */
    frequency?: Frequency;
}
