import { DateAndTimeDetails } from "./DateAndTimeDetails";
import { DummyNet8 } from "./DummyNet8";

/**
 * dateInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface DateInfo1 {
    /** dateAndTimeDetails[] */
    dateAndTimeDetails?: Array<DateAndTimeDetails>;
    /** Dummy.NET */
    "Dummy.NET"?: DummyNet8;
}
