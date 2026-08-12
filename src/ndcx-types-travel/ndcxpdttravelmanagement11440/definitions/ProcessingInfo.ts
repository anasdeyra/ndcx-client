import { AddrVerification } from "./AddrVerification";
import { CustomerAuthStatus } from "./CustomerAuthStatus";

/** ProcessingInfo */
export interface ProcessingInfo {
    /** AddrVerification */
    AddrVerification?: AddrVerification;
    /** xs:string */
    CAVV?: string;
    /** CustomerAuthStatus */
    CustomerAuthStatus?: CustomerAuthStatus;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    ECI?: string;
}
