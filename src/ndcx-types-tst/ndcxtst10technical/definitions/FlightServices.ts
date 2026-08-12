import { CabinInfo } from "./CabinInfo";
import { ClassInfo } from "./ClassInfo";

/**
 * flightServices
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FlightServices {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    serviceType?: string;
    /** cabinInfo[] */
    cabinInfo?: Array<CabinInfo>;
    /** classInfo[] */
    classInfo?: Array<ClassInfo>;
}
