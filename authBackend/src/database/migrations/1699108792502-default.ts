import { MigrationInterface, QueryRunner } from "typeorm";

export class Default1699108792502 implements MigrationInterface {
    name = 'Default1699108792502'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX \`IDX_638dc30e7af06afb4d48e68598\` ON \`users\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`aadhar_no\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`blood_group\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`user_type\``);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`user_type\` enum ('1', '2') NOT NULL DEFAULT '2'`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`blood_group\` enum ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-') NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`aadhar_no\` varchar(255) NOT NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX \`IDX_638dc30e7af06afb4d48e68598\` ON \`users\` (\`aadhar_no\`)`);
    }

}
