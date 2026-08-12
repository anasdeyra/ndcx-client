import { Type13 } from "./Type13";
import { PhoneNumber1 } from "./PhoneNumber1";
import { Position3 } from "./Position3";

/**
 * Device
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Device7 {
    /** Type */
    Type?: Type13;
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
