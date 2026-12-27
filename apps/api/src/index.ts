import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { Module, Controller, Get, Post, Body, Injectable } from '@nestjs/common';
import { z } from 'zod';

@Injectable()
class AppService {
  health(){ return {status:'ok',service:'aapka-apna-travels-api',environment:process.env.NODE_ENV??'development',timestamp:new Date().toISOString()}; }
  integrations(){
    const configured=(key:string)=>Boolean(process.env[key]);
    return {mode:'configuration-check',providers:{amadeus:configured('AMADEUS_CLIENT_ID')&&configured('AMADEUS_CLIENT_SECRET')?'credentials-configured':'awaiting-credentials',hotelbeds:configured('HOTELBEDS_API_KEY')&&configured('HOTELBEDS_SECRET')?'credentials-configured':'awaiting-credentials',razorpay:configured('RAZORPAY_KEY_ID')&&configured('RAZORPAY_KEY_SECRET')?'credentials-configured':'awaiting-credentials',openai:configured('OPENAI_API_KEY')?'credentials-configured':'awaiting-credentials',whatsapp:configured('WHATSAPP_ACCESS_TOKEN')?'credentials-configured':'awaiting-credentials'},note:'Credentials configured does not mean supplier production approval or successful live booking. Verify each provider connection before enabling production.'};
  }
}
@Controller()
class AppController {
  constructor(private readonly service:AppService){}
  @Get('health') health(){return this.service.health();}
  @Get('v1/integrations/status') integrations(){return this.service.integrations();}
  @Post('v1/enquiries') enquiry(@Body() body:unknown){
    const schema=z.object({name:z.string().min(2).max(100),phone:z.string().min(8).max(20),destination:z.string().min(2).max(120),budget:z.string().max(100).optional()});
    const parsed=schema.safeParse(body);
    if(!parsed.success) return {ok:false,error:'Invalid enquiry details',details:parsed.error.flatten()};
    // TODO: persist enquiry through Prisma and enqueue notifications after database setup.
    return {ok:true,status:'received-in-development',message:'API validation passed. Connect database persistence before production use.'};
  }
}
@Module({controllers:[AppController],providers:[AppService]})
class AppModule{}
async function bootstrap(){const app=await NestFactory.create(AppModule);app.enableCors({origin:process.env.WEB_URL??'http://localhost:3000',credentials:true});app.setGlobalPrefix('');const port=Number(process.env.API_PORT??4000);await app.listen(port);console.log(`Aapka Apna Travels API listening on ${port}`);}
bootstrap();
