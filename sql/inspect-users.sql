/*
    inspect-users.sql
    Dumps the schema and contents of dbo.Users in AtlasDb.

    Notes:
      - USE / GO must stay outside the TRY block: GO is a batch separator,
        not a T-SQL statement, and cannot appear inside control-of-flow.
      - Every BEGIN TRY needs a matching END TRY + BEGIN CATCH / END CATCH.
*/

USE [AtlasDb];
GO

SET NOCOUNT ON;
GO

BEGIN TRY

    IF OBJECT_ID(N'dbo.Users', N'U') IS NULL
        THROW 50000, N'Table dbo.Users does not exist in AtlasDb.', 1;

    -- 1) Columns (schema)
    SELECT
        c.COLUMN_NAME,
        c.DATA_TYPE,
        c.IS_NULLABLE,
        c.CHARACTER_MAXIMUM_LENGTH,
        c.ORDINAL_POSITION
    FROM INFORMATION_SCHEMA.COLUMNS AS c
    WHERE c.TABLE_SCHEMA = N'dbo'
      AND c.TABLE_NAME   = N'Users'
    ORDER BY c.ORDINAL_POSITION;

    -- 2) All rows / all columns
    SELECT *
    FROM dbo.Users;

END TRY
BEGIN CATCH

    SELECT
        ERROR_NUMBER()    AS ErrorNumber,
        ERROR_SEVERITY()  AS ErrorSeverity,
        ERROR_STATE()     AS ErrorState,
        ERROR_PROCEDURE() AS ErrorProcedure,
        ERROR_LINE()      AS ErrorLine,
        ERROR_MESSAGE()   AS ErrorMessage;

    THROW;

END CATCH;
GO
