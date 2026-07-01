const { describe, test, expect }= require("@jest/globals");
const { AppError }= require("../../../core/errors/app");

describe("CORE APPLICATION ERROR", ()=>{

    const mockErrorMessage= 'mock-error-message';
    const mockCause= new Error('mock-cause');
    const mockCode= 'mock-code';

    test("Class AppError should be defined as a class", ()=>{

        expect(AppError).toBeDefined();
        expect(new AppError()).toBeInstanceOf(AppError);

    });

    test("Class AppError should be instance of Error", ()=>{
        expect(new AppError()).toBeInstanceOf(Error);
    });

    test("Class AppError should be set messages properly.", ()=>{
        expect(new AppError(mockErrorMessage).message).toBe(mockErrorMessage);
    });

    test("Class AppError should be set cause properly.", ()=>{
        expect(new AppError(mockErrorMessage, { cause: mockCause }).cause).toBe(mockCause);
    });

    test("Class AppError should be set code properly.", ()=>{
        expect(new AppError(mockErrorMessage, { code: mockCode }).code).toBe(mockCode);
    });

});