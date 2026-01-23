import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from "@nestjs/common"
import { Request, Response } from "express"

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<Response>()
    const request = ctx.getRequest<Request>()
    const status = exception.getStatus()
    const responseData = exception.getResponse() as any

    let formatResponse

    switch (status) {
      case HttpStatus.BAD_REQUEST:
        formatResponse = {
          error: "Validation failed",
          details: exception.getResponse(),
        }
        break

      case HttpStatus.NOT_FOUND:
        formatResponse = {
          error: "Not found",
          message: exception.message,
        }
        break

      case HttpStatus.INTERNAL_SERVER_ERROR:
        formatResponse = {
          error: "Internal server error",
          message: exception.message,
        }
    }
    response.status(status).json(formatResponse)
  }
}
