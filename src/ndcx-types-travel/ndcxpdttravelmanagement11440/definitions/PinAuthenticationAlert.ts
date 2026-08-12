import { AuthRequest } from "./AuthRequest";
import { AuthResponse } from "./AuthResponse";

/**
 * PIN_AuthenticationAlert
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PinAuthenticationAlert {
    /** AuthRequest */
    AuthRequest?: AuthRequest;
    /** AuthResponse */
    AuthResponse?: AuthResponse;
}
