import { TaxDetails1 } from "./TaxDetails1";
import { DummyNet10 } from "./DummyNet10";

/**
 * taxInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TaxInformation {
    /** taxDetails[] */
    taxDetails?: Array<TaxDetails1>;
    /** Dummy.NET */
    "Dummy.NET"?: DummyNet10;
}
