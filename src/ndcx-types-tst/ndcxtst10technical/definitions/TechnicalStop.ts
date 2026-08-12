import { StopDetails } from "./StopDetails";
import { DummyNet1 } from "./DummyNet1";

/**
 * technicalStop
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface TechnicalStop {
    /** stopDetails[] */
    stopDetails?: Array<StopDetails>;
    /** Dummy.NET */
    "Dummy.NET"?: DummyNet1;
}
