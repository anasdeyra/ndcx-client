import { InternalIdDetails } from "./InternalIdDetails";

/**
 * agentId
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AgentId {
    /** AlphaNumericString_Length1To15|xs:string|minLength,maxLength */
    companyIdNumber?: string;
    /** internalIdDetails[] */
    internalIdDetails?: Array<InternalIdDetails>;
}
