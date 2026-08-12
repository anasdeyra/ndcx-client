import { AuthenticationData } from "./AuthenticationData";
import { MerchantUrl } from "./MerchantUrl";
import { TdsBlobData } from "./TdsBlobData";

/**
 * tdsInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TdsInformation {
    /** authenticationData */
    authenticationData?: AuthenticationData;
    /** acsURL */
    acsURL?: MerchantUrl;
    /** tdsBlobData[] */
    tdsBlobData?: Array<TdsBlobData>;
}
