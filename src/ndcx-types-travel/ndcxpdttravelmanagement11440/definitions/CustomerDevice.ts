import { Type15 } from "./Type15";
import { PhoneNumber1 } from "./PhoneNumber1";

/**
 * CustomerDevice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface CustomerDevice {
    /** Type */
    Type?: Type15;
    /** PhoneNumber */
    PhoneNumber?: PhoneNumber1;
    /** ShortDescSimpleType|xs:string|maxLength */
    IP_Address?: string;
    /** ShortDescSimpleType|xs:string|maxLength */
    MAC_Address?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** xs:string */
    BowserAcceptHeader?: string;
    /** xs:string */
    BrowserUserAgentHeader?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    DeviceCategoryCode?: string;
}
