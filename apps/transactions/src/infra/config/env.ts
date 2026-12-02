import { plainToInstance } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Min,
  validateSync,
} from 'class-validator';

enum NodeEnv {
  Development = 'development',
  Test = 'test',
  Production = 'production',
}

export class Env {
  @IsEnum(NodeEnv)
  @IsOptional()
  NODE_ENV: NodeEnv = NodeEnv.Development;

  @IsInt()
  @Min(1)
  @Max(65535)
  @IsOptional()
  TRANSACTIONS_PORT: number = 3002;

  @IsUrl({ protocols: ['postgres', 'postgresql'], require_tld: false })
  @IsNotEmpty()
  TRANSACTIONS_DATABASE_URL: string;

  @IsUrl({ protocols: ['http', 'https'], require_tld: false })
  @IsOptional()
  ACCOUNTS_SERVICE_URL: string = 'http://localhost:3001';

  @IsInt()
  @Min(1)
  @IsOptional()
  ACCOUNTS_REQUEST_TIMEOUT_MS: number = 3000;

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  KAFKA_BROKERS: string = 'localhost:9094';

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  KAFKA_CLIENT_ID: string = 'transactions';

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  KAFKA_CONSUMER_GROUP_ID: string = 'transactions-statement-consumer';

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  KAFKA_TRANSACTIONS_TOPIC: string = 'transactions.events';
}

export function validateEnv(config: Record<string, unknown>): Env {
  const env = plainToInstance(Env, config, {
    enableImplicitConversion: true,
    exposeDefaultValues: true,
  });
  const errors = validateSync(env, { skipMissingProperties: false });
  if (errors.length > 0) {
    throw new Error(
      `Invalid environment variables:\n${errors.map((e) => Object.values(e.constraints ?? {}).join(', ')).join('\n')}`,
    );
  }
  return env;
}
