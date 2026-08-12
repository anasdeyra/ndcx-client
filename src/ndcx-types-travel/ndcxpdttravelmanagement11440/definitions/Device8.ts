import { Type14 } from "./Type14";
import { PhoneNumber1 } from "./PhoneNumber1";
import { Position3 } from "./Position3";

/**
 * Device
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Device8 {
    /** Type */
    Type?: Type14;
    /** PhoneNumber */
    PhoneNumber?: PhoneNumber1;
    /** ShortDescSimpleType|xs:string|maxLength */
    IP_Address?: string;
    /** ShortDescSimpleType|xs:string|maxLength */
    MAC_Address?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Position */
    Position?: Position3;
}
