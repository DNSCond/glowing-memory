import {CustomError} from "anthelpers";

export class WillNotResolveError extends CustomError<null> {
    constructor(willNotResolve: string) {
        super(`${willNotResolve} cannot be resolved`, null);
    }
}
