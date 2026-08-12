import { BaseFare } from "./BaseFare";
import { EquivFare } from "./EquivFare";
import { Total1 } from "./Total1";
import { Taxes2 } from "./Taxes2";
import { UnstructuredFareCalcInfo } from "./UnstructuredFareCalcInfo";
import { FareInfo1 } from "./FareInfo1";

/**
 * FareInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface FareInfo {
    /** BaseFare */
    BaseFare?: BaseFare;
    /** EquivFare */
    EquivFare?: EquivFare;
    /** Total */
    Total?: Total1;
    /** Taxes */
    Taxes?: Taxes2;
    /** UnstructuredFareCalcInfo */
    UnstructuredFareCalcInfo?: UnstructuredFareCalcInfo;
    /** FareInfo */
    FareInfo?: FareInfo1;
}
