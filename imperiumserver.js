import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

// Configurações
app.use(cors({ origin: '*' })); // Wildcard pros teus Reacts foderem sem CORS
app.use(express.static(path.join(__dirname, '.')));
app.use(express.json());

// Middleware erros
app.use((err, req, res, next) => {
    console.error('Erro servidor:', err);
    res.status(500).json({ error: 'Erro interno do servidor' });
});

// BasicAuth pra protegidas
const basicAuth = (req, res, next) => {
    const auth = req.headers['authorization'];
    const USER = 'ZerefVeilSystem';
    const PASS = 'ZerefxNebulosoSystem';
    if (!auth || !auth.startsWith('Basic ')) {
        res.set('WWW-Authenticate', 'Basic realm="Painel Imperium-API"');
        return res.status(401).send('Autenticação requerida');
    }
    const base64 = auth.split(' ')[1];
    const [user, pass] = Buffer.from(base64, 'base64').toString().split(':');
    if (user === USER && pass === PASS) return next();
    res.set('WWW-Authenticate', 'Basic realm="Painel Imperium-API"');
    return res.status(401).send('Credenciais inválidas');
};

// UAZAPI
const BASE_URL = 'https://imperiumsender.uazapi.com';
const ADMIN_TOKEN = 'v1Q39dicdkTrlQw7XSq9tHwz6902iFX4rq74KcURqGEOdzekiA';

// INSTANCES (tua lista de 100 – cola aqui, caralho)
const INSTANCES = [
    {
        "idnumber": "1",
        "id": "r9fe524d35b9e4b",
        "token": "ed440da4-fbb2-4fc6-9076-a11a71761582",
        "apiKey": "ed440da4-fbb2-4fc6-9076-a11a71761582"
    },
    {
        "idnumber": "2",
        "id": "r7b6d1458b45f8f",
        "token": "0d81e380-3f2f-4835-8b90-d4e9720d428c",
        "apiKey": "0d81e380-3f2f-4835-8b90-d4e9720d428c"
    },
    {
        "idnumber": "3",
        "id": "r480bbcb7059951",
        "token": "94b587ca-7c8b-4cba-a362-05ef30d50d6f",
        "apiKey": "94b587ca-7c8b-4cba-a362-05ef30d50d6f"
    },
    {
        "idnumber": "4",
        "id": "r3360e0515dbc71",
        "token": "822f47c7-a89e-47c4-92af-8514bd0844b8",
        "apiKey": "822f47c7-a89e-47c4-92af-8514bd0844b8"
    },
    {
        "idnumber": "5",
        "id": "r4e2d48d758bca2",
        "token": "9d8a838e-1b08-4308-a688-0a1e0a546e9a",
        "apiKey": "9d8a838e-1b08-4308-a688-0a1e0a546e9a"
    },
    {
        "idnumber": "6",
        "id": "r3931253be35f28",
        "token": "b2bf54a5-0db3-4101-ac97-96b88df13c49",
        "apiKey": "b2bf54a5-0db3-4101-ac97-96b88df13c49"
    },
    {
        "idnumber": "7",
        "id": "r53d9217cb4eed8",
        "token": "4f358ea6-fe5a-4caa-8baf-1685faf67dc9",
        "apiKey": "4f358ea6-fe5a-4caa-8baf-1685faf67dc9"
    },
    {
        "idnumber": "8",
        "id": "r6b6684e9874af9",
        "token": "f4a09a7b-d248-40fe-af05-0c890434099f",
        "apiKey": "f4a09a7b-d248-40fe-af05-0c890434099f"
    },
    {
        "idnumber": "9",
        "id": "r87b45929831671",
        "token": "b5a457f6-68bd-4cfd-a2b5-8fd7173d8fc2",
        "apiKey": "b5a457f6-68bd-4cfd-a2b5-8fd7173d8fc2"
    },
    {
        "idnumber": "10",
        "id": "r650466e44f60d8",
        "token": "eda564d3-c7d2-4f6e-8237-a717ec09ae35",
        "apiKey": "eda564d3-c7d2-4f6e-8237-a717ec09ae35"
    },
    {
        "idnumber": "11",
        "id": "redb60ba87904ba",
        "token": "684cc561-0406-4761-ae9b-d93c748659ee",
        "apiKey": "684cc561-0406-4761-ae9b-d93c748659ee"
    },
    {
        "idnumber": "12",
        "id": "r155fdf11c69dff",
        "token": "bda0ff08-1322-404f-831d-08e16756e523",
        "apiKey": "bda0ff08-1322-404f-831d-08e16756e523"
    },
    {
        "idnumber": "13",
        "id": "r11f46af71f7bba",
        "token": "38125336-1df4-4748-9707-2fc0beb606c9",
        "apiKey": "38125336-1df4-4748-9707-2fc0beb606c9"
    },
    {
        "idnumber": "14",
        "id": "rca1e10197f7f1c",
        "token": "a3c72c8f-727d-40d8-b79e-5d99286717a3",
        "apiKey": "a3c72c8f-727d-40d8-b79e-5d99286717a3"
    },
    {
        "idnumber": "15",
        "id": "rbd66c7929b572c",
        "token": "3e531804-8fcd-433a-a567-d8545bc4be43",
        "apiKey": "3e531804-8fcd-433a-a567-d8545bc4be43"
    },
    {
        "idnumber": "16",
        "id": "r26578d28f5be91",
        "token": "53cba231-489e-4325-9048-d770668b2709",
        "apiKey": "53cba231-489e-4325-9048-d770668b2709"
    },
    {
        "idnumber": "17",
        "id": "ra868ae195130c9",
        "token": "faffbf9a-205a-4ecb-b574-97a1b3ec3b9d",
        "apiKey": "faffbf9a-205a-4ecb-b574-97a1b3ec3b9d"
    },
    {
        "idnumber": "18",
        "id": "re801182164c23d",
        "token": "b795bac2-5232-4f5b-a010-e13b2e4dcf15",
        "apiKey": "b795bac2-5232-4f5b-a010-e13b2e4dcf15"
    },
    {
        "idnumber": "19",
        "id": "r2d33816bac17cb",
        "token": "8f497b37-260e-4834-9b5e-3bcfb5b927d5",
        "apiKey": "8f497b37-260e-4834-9b5e-3bcfb5b927d5"
    },
    {
        "idnumber": "20",
        "id": "rd8f0d08c47483f",
        "token": "59fd5fd0-e92f-4bdb-ac74-fcac47fa37cc",
        "apiKey": "59fd5fd0-e92f-4bdb-ac74-fcac47fa37cc"
    },
    {
        "idnumber": "21",
        "id": "r68a1dc09211b58",
        "token": "dc993d36-e03b-4023-9120-7dfce56854bd",
        "apiKey": "dc993d36-e03b-4023-9120-7dfce56854bd"
    },
    {
        "idnumber": "22",
        "id": "rcb8aaab52aab04",
        "token": "d61e47f8-cb14-4f1d-a7c9-36921e482c11",
        "apiKey": "d61e47f8-cb14-4f1d-a7c9-36921e482c11"
    },
    {
        "idnumber": "23",
        "id": "r0572f5a82a04ca",
        "token": "04d015ce-ec15-4f42-a025-b5beeb01f155",
        "apiKey": "04d015ce-ec15-4f42-a025-b5beeb01f155"
    },
    {
        "idnumber": "24",
        "id": "rec03c726572b6a",
        "token": "e7385e28-73b9-451c-bbe3-3fada004facc",
        "apiKey": "e7385e28-73b9-451c-bbe3-3fada004facc"
    },
    {
        "idnumber": "25",
        "id": "r2d3a66ab16bb89",
        "token": "8d07c82f-7ea5-4f09-a02c-a4a8fb4a1ff4",
        "apiKey": "8d07c82f-7ea5-4f09-a02c-a4a8fb4a1ff4"
    },
    {
        "idnumber": "26",
        "id": "r9bcd2c7a7ab9e9",
        "token": "ee05bb3e-223d-491e-9da1-b4194803fc9b",
        "apiKey": "ee05bb3e-223d-491e-9da1-b4194803fc9b"
    },
    {
        "idnumber": "27",
        "id": "r40d431be009c9c",
        "token": "fc7c36cb-fcd6-4731-a31c-9733a0320db9",
        "apiKey": "fc7c36cb-fcd6-4731-a31c-9733a0320db9"
    },
    {
        "idnumber": "28",
        "id": "r7e2fa6280ed6cb",
        "token": "6892c573-9900-4ebb-a7d7-62707abb93c2",
        "apiKey": "6892c573-9900-4ebb-a7d7-62707abb93c2"
    },
    {
        "idnumber": "29",
        "id": "r0682f1c5444b14",
        "token": "910e213f-b42e-438f-abf9-8e8297e00d1a",
        "apiKey": "910e213f-b42e-438f-abf9-8e8297e00d1a"
    },
    {
        "idnumber": "30",
        "id": "r0fa173813872c3",
        "token": "8d51fafc-ba44-4dcd-a433-ded685869ebd",
        "apiKey": "8d51fafc-ba44-4dcd-a433-ded685869ebd"
    },
    {
        "idnumber": "31",
        "id": "r1203cf4fac32ff",
        "token": "823bfafa-12b9-450c-a07a-93ce5fe60898",
        "apiKey": "823bfafa-12b9-450c-a07a-93ce5fe60898"
    },
    {
        "idnumber": "32",
        "id": "r22d452e03ee302",
        "token": "faa61d02-2537-4883-9833-4a214af058f8",
        "apiKey": "faa61d02-2537-4883-9833-4a214af058f8"
    },
    {
        "idnumber": "33",
        "id": "r495cdbdcf3e756",
        "token": "10228236-1e6d-4429-8be5-0133c6c038be",
        "apiKey": "10228236-1e6d-4429-8be5-0133c6c038be"
    },
    {
        "idnumber": "34",
        "id": "r3d1ecbc76426f8",
        "token": "31b16cd5-1612-449e-ada7-6b1f298979d8",
        "apiKey": "31b16cd5-1612-449e-ada7-6b1f298979d8"
    },
    {
        "idnumber": "35",
        "id": "rd5bf06dc7851e7",
        "token": "efdca455-0b3c-4b8e-80f9-e930498a3408",
        "apiKey": "efdca455-0b3c-4b8e-80f9-e930498a3408"
    },
    {
        "idnumber": "36",
        "id": "r226f44ebd89e1c",
        "token": "14b907e2-d570-4493-b7e9-eedf09b238d7",
        "apiKey": "14b907e2-d570-4493-b7e9-eedf09b238d7"
    },
    {
        "idnumber": "37",
        "id": "reeb4fa13c4e490",
        "token": "e53e900c-af46-4246-a5ed-51e329d0413c",
        "apiKey": "e53e900c-af46-4246-a5ed-51e329d0413c"
    },
    {
        "idnumber": "38",
        "id": "rd94af4b8357798",
        "token": "d97dadf4-8577-4fa1-9ad6-4ce1868d4b90",
        "apiKey": "d97dadf4-8577-4fa1-9ad6-4ce1868d4b90"
    },
    {
        "idnumber": "39",
        "id": "r0c091fc8c1e0ee",
        "token": "1336f71f-2ce8-4888-90cb-4096036bf672",
        "apiKey": "1336f71f-2ce8-4888-90cb-4096036bf672"
    },
    {
        "idnumber": "40",
        "id": "r60c51cfb182954",
        "token": "dbb78605-199f-4518-965a-ba31c60909af",
        "apiKey": "dbb78605-199f-4518-965a-ba31c60909af"
    },
    {
        "idnumber": "41",
        "id": "r1ab03840f3847c",
        "token": "cbd9a5ae-e2a6-442b-803a-a27555564df4",
        "apiKey": "cbd9a5ae-e2a6-442b-803a-a27555564df4"
    },
    {
        "idnumber": "42",
        "id": "r8072a7a14c9fa3",
        "token": "e62f8856-f09d-4aa3-a143-69a585f4eade",
        "apiKey": "e62f8856-f09d-4aa3-a143-69a585f4eade"
    },
    {
        "idnumber": "43",
        "id": "re1468806ce9c01",
        "token": "3cdcae94-c50a-449f-9479-6d047493de4f",
        "apiKey": "3cdcae94-c50a-449f-9479-6d047493de4f"
    },
    {
        "idnumber": "44",
        "id": "rb04963a15ad1e3",
        "token": "126cd5f4-0df7-4c6a-b6cd-eaf6ac0fe153",
        "apiKey": "126cd5f4-0df7-4c6a-b6cd-eaf6ac0fe153"
    },
    {
        "idnumber": "45",
        "id": "r9e97f6ce3b1895",
        "token": "57c2ee92-cfba-474e-8a1d-504ea340b5c6",
        "apiKey": "57c2ee92-cfba-474e-8a1d-504ea340b5c6"
    },
    {
        "idnumber": "46",
        "id": "r3cc39b91f56f82",
        "token": "d8815e6f-fb18-4b34-8911-b7aac62c8d1b",
        "apiKey": "d8815e6f-fb18-4b34-8911-b7aac62c8d1b"
    },
    {
        "idnumber": "47",
        "id": "rc6c6cc729064dc",
        "token": "8c84d370-3077-4b16-b1b0-a830e838f983",
        "apiKey": "8c84d370-3077-4b16-b1b0-a830e838f983"
    },
    {
        "idnumber": "48",
        "id": "rf989658029719a",
        "token": "e1e0d35d-0963-4c18-a39b-cd8843d7b3ae",
        "apiKey": "e1e0d35d-0963-4c18-a39b-cd8843d7b3ae"
    },
    {
        "idnumber": "49",
        "id": "r412af8f15a2511",
        "token": "9baed4a6-25e0-4383-b976-689cb45e222c",
        "apiKey": "9baed4a6-25e0-4383-b976-689cb45e222c"
    },
    {
        "idnumber": "50",
        "id": "rcb019d4f3794a1",
        "token": "572c98b4-8bff-4c0f-9919-7d426573deef",
        "apiKey": "572c98b4-8bff-4c0f-9919-7d426573deef"
    },
    {
        "idnumber": "51",
        "id": "rbb5eba16a4d7cb",
        "token": "36c2baa7-8759-4fc1-96b6-3387a5eba9db",
        "apiKey": "36c2baa7-8759-4fc1-96b6-3387a5eba9db"
    },
    {
        "idnumber": "52",
        "id": "rb5cf3649ea4263",
        "token": "3ed85fe5-b817-4510-b80f-79bd2813b8c3",
        "apiKey": "3ed85fe5-b817-4510-b80f-79bd2813b8c3"
    },
    {
        "idnumber": "53",
        "id": "r643ce0d48494ec",
        "token": "59aabc0c-b1ff-4414-a7d1-7976d6b673ac",
        "apiKey": "59aabc0c-b1ff-4414-a7d1-7976d6b673ac"
    },
    {
        "idnumber": "54",
        "id": "r75d3ce1167fccb",
        "token": "6232840f-70b4-4f10-bc7f-ae9713b1a807",
        "apiKey": "6232840f-70b4-4f10-bc7f-ae9713b1a807"
    },
    {
        "idnumber": "55",
        "id": "r2ad7fd86b8b8da",
        "token": "5605d315-984e-4f01-aa5b-1b9d8dc985c2",
        "apiKey": "5605d315-984e-4f01-aa5b-1b9d8dc985c2"
    },
    {
        "idnumber": "56",
        "id": "r7e39d78214b574",
        "token": "20ccf175-003b-4ffb-b8ae-b8aad465169a",
        "apiKey": "20ccf175-003b-4ffb-b8ae-b8aad465169a"
    },
    {
        "idnumber": "57",
        "id": "r9334b8833393fa",
        "token": "05606933-f3fc-4e08-bce5-5356c3e42249",
        "apiKey": "05606933-f3fc-4e08-bce5-5356c3e42249"
    },
    {
        "idnumber": "58",
        "id": "r58c79b40b4c8a2",
        "token": "f9c5e292-2431-4be6-8565-6f8c16b56087",
        "apiKey": "f9c5e292-2431-4be6-8565-6f8c16b56087"
    },
    {
        "idnumber": "59",
        "id": "re4cc9bba38427c",
        "token": "dc6c148b-b8aa-4574-9ff6-7ed92a06844c",
        "apiKey": "dc6c148b-b8aa-4574-9ff6-7ed92a06844c"
    },
    {
        "idnumber": "60",
        "id": "rc0d1e1a6a15440",
        "token": "e4f8f014-2cc5-459a-b637-9831c3df88b0",
        "apiKey": "e4f8f014-2cc5-459a-b637-9831c3df88b0"
    },
    {
        "idnumber": "61",
        "id": "r0c616bd6d8fffd",
        "token": "83a7c111-1b88-47de-bf52-2f99dcc2daa7",
        "apiKey": "83a7c111-1b88-47de-bf52-2f99dcc2daa7"
    },
    {
        "idnumber": "62",
        "id": "r05fa86bbfc069a",
        "token": "d7ccd1e9-acac-4ece-aec7-77e0ff45059c",
        "apiKey": "d7ccd1e9-acac-4ece-aec7-77e0ff45059c"
    },
    {
        "idnumber": "63",
        "id": "re1195a5cf9ccc5",
        "token": "65a2b6a6-611a-4051-93e8-08981518659d",
        "apiKey": "65a2b6a6-611a-4051-93e8-08981518659d"
    },
    {
        "idnumber": "64",
        "id": "r4d5945055a3ee5",
        "token": "58d34fda-b354-4d41-8291-47292879811a",
        "apiKey": "58d34fda-b354-4d41-8291-47292879811a"
    },
    {
        "idnumber": "65",
        "id": "reb1851c937e6ff",
        "token": "a1f34041-b6b6-4707-a76a-cb8f1257a09f",
        "apiKey": "a1f34041-b6b6-4707-a76a-cb8f1257a09f"
    },
    {
        "idnumber": "66",
        "id": "re342a0342e8910",
        "token": "44230ce1-efae-42fd-95c4-1b297bb07f13",
        "apiKey": "44230ce1-efae-42fd-95c4-1b297bb07f13"
    },
    {
        "idnumber": "67",
        "id": "rcd148ed0d29678",
        "token": "2f286f52-6bc6-4fc0-96e4-f97ad78a76d8",
        "apiKey": "2f286f52-6bc6-4fc0-96e4-f97ad78a76d8"
    },
    {
        "idnumber": "68",
        "id": "r1f5dd3b37f8e38",
        "token": "57a3f669-7b2a-42d5-919b-8668c7d42b17",
        "apiKey": "57a3f669-7b2a-42d5-919b-8668c7d42b17"
    },
    {
        "idnumber": "69",
        "id": "rdb250d35238643",
        "token": "9a0d2018-1daf-4a39-b57b-71643505f08c",
        "apiKey": "9a0d2018-1daf-4a39-b57b-71643505f08c"
    },
    {
        "idnumber": "70",
        "id": "r5fe86503caa83e",
        "token": "d7b43dc8-e228-4b30-8ebe-f0787f2a6f66",
        "apiKey": "d7b43dc8-e228-4b30-8ebe-f0787f2a6f66"
    },
    {
        "idnumber": "71",
        "id": "rf0792553230b55",
        "token": "247e651c-9bed-488f-8e53-2e148371662d",
        "apiKey": "247e651c-9bed-488f-8e53-2e148371662d"
    },
    {
        "idnumber": "72",
        "id": "rd5d1e976ee21f1",
        "token": "e91927c8-af1a-4704-8663-d54db9cca224",
        "apiKey": "e91927c8-af1a-4704-8663-d54db9cca224"
    },
    {
        "idnumber": "73",
        "id": "r61391c6f2283a3",
        "token": "b6e398af-1850-4291-b82c-f77c9760daef",
        "apiKey": "b6e398af-1850-4291-b82c-f77c9760daef"
    },
    {
        "idnumber": "74",
        "id": "r846186cabfdd55",
        "token": "c5f74b65-f098-4143-be16-a475c1aa62cb",
        "apiKey": "c5f74b65-f098-4143-be16-a475c1aa62cb"
    },
    {
        "idnumber": "75",
        "id": "rc1aa42b6702e74",
        "token": "e3f32d21-8bdb-4874-bae1-9487e103fb34",
        "apiKey": "e3f32d21-8bdb-4874-bae1-9487e103fb34"
    },
    {
        "idnumber": "76",
        "id": "ra051ef03deb87a",
        "token": "74a11202-ea7d-4308-8bef-474a04f0973e",
        "apiKey": "74a11202-ea7d-4308-8bef-474a04f0973e"
    },
    {
        "idnumber": "77",
        "id": "r981182a78ff6aa",
        "token": "1a5078a8-ca31-4c4f-a625-9b88922f5c6f",
        "apiKey": "1a5078a8-ca31-4c4f-a625-9b88922f5c6f"
    },
    {
        "idnumber": "78",
        "id": "r27b48d491d5cb0",
        "token": "1a4644bb-bdf5-47f8-8fc1-67eb8dabdaeb",
        "apiKey": "1a4644bb-bdf5-47f8-8fc1-67eb8dabdaeb"
    },
    {
        "idnumber": "79",
        "id": "rbe9362bee1e20d",
        "token": "f3ca2d10-373c-456f-8a2e-c34b166cf2d4",
        "apiKey": "f3ca2d10-373c-456f-8a2e-c34b166cf2d4"
    },
    {
        "idnumber": "80",
        "id": "raa5c201b788500",
        "token": "d4f4ed41-6424-423a-ae58-bb36cf416f4d",
        "apiKey": "d4f4ed41-6424-423a-ae58-bb36cf416f4d"
    },
    {
        "idnumber": "81",
        "id": "r6e8a0c943a5690",
        "token": "56c8959a-c62c-4f1c-8b06-3dbdff8ba673",
        "apiKey": "56c8959a-c62c-4f1c-8b06-3dbdff8ba673"
    },
    {
        "idnumber": "82",
        "id": "r2aad97dccbf5ac",
        "token": "d13fce2a-52cb-4ec1-b4ad-5f090ea18db3",
        "apiKey": "d13fce2a-52cb-4ec1-b4ad-5f090ea18db3"
    },
    {
        "idnumber": "83",
        "id": "r3aebd7145c0cb3",
        "token": "f4085617-9d4b-4fe8-bb8d-0bf0ff89d591",
        "apiKey": "f4085617-9d4b-4fe8-bb8d-0bf0ff89d591"
    },
    {
        "idnumber": "84",
        "id": "r4f9609623ee5a5",
        "token": "bbe52a8b-91d8-4708-884a-57a5ccd340b3",
        "apiKey": "bbe52a8b-91d8-4708-884a-57a5ccd340b3"
    },
    {
        "idnumber": "85",
        "id": "rbb7d5418c7def5",
        "token": "4f926214-10ab-46ee-a8aa-486a9ac40de5",
        "apiKey": "4f926214-10ab-46ee-a8aa-486a9ac40de5"
    },
    {
        "idnumber": "86",
        "id": "r59eee10f26addd",
        "token": "cca78b0a-4050-4d91-b652-6623da28be56",
        "apiKey": "cca78b0a-4050-4d91-b652-6623da28be56"
    },
    {
        "idnumber": "87",
        "id": "rfff8229b8e906c",
        "token": "61839669-dab2-45c1-a692-7bdf523b81c4",
        "apiKey": "61839669-dab2-45c1-a692-7bdf523b81c4"
    },
    {
        "idnumber": "88",
        "id": "r483535bbb2d1d1",
        "token": "37943901-fd0f-4e1c-be8f-aa3049eeb531",
        "apiKey": "37943901-fd0f-4e1c-be8f-aa3049eeb531"
    },
    {
        "idnumber": "89",
        "id": "r688e4892d8a2e2",
        "token": "0f6d48da-39df-4b5e-bea3-cd372dadf72d",
        "apiKey": "0f6d48da-39df-4b5e-bea3-cd372dadf72d"
    },
    {
        "idnumber": "90",
        "id": "r16851009e7a21c",
        "token": "378fa292-667b-4c44-be8a-8af8105c21af",
        "apiKey": "378fa292-667b-4c44-be8a-8af8105c21af"
    },
    {
        "idnumber": "91",
        "id": "r401078685fd312",
        "token": "869c60ef-de02-4312-a5cc-d9ab20554efc",
        "apiKey": "869c60ef-de02-4312-a5cc-d9ab20554efc"
    },
    {
        "idnumber": "92",
        "id": "r748030640deaa6",
        "token": "5cf48a61-b007-43de-8c86-80160e79ab67",
        "apiKey": "5cf48a61-b007-43de-8c86-80160e79ab67"
    },
    {
        "idnumber": "93",
        "id": "rda541d82297c87",
        "token": "c9dc4917-c84d-4538-90ac-2060d802bd96",
        "apiKey": "c9dc4917-c84d-4538-90ac-2060d802bd96"
    },
    {
        "idnumber": "94",
        "id": "r683853a8e2d1f8",
        "token": "4e669043-e60a-465d-903b-d35c4ff36448",
        "apiKey": "4e669043-e60a-465d-903b-d35c4ff36448"
    },
    {
        "idnumber": "95",
        "id": "red9c3980607836",
        "token": "cc913a86-c400-4262-9cd4-6e0d782b4c97",
        "apiKey": "cc913a86-c400-4262-9cd4-6e0d782b4c97"
    },
    {
        "idnumber": "96",
        "id": "r3f7e1369049fbe",
        "token": "6a69d705-9a03-4abd-bf1d-97f91dd12c7c",
        "apiKey": "6a69d705-9a03-4abd-bf1d-97f91dd12c7c"
    },
    {
        "idnumber": "97",
        "id": "rbfd91b74ebd9d8",
        "token": "15e33a82-14d0-4ed2-8f49-8e9bc4fcb2c4",
        "apiKey": "15e33a82-14d0-4ed2-8f49-8e9bc4fcb2c4"
    },
    {
        "idnumber": "98",
        "id": "r9f2c91a403d01c",
        "token": "7b432781-e2a0-4fa6-9471-2e285e1cb2e2",
        "apiKey": "7b432781-e2a0-4fa6-9471-2e285e1cb2e2"
    },
    {
        "idnumber": "99",
        "id": "rd8a079b15dfeed",
        "token": "09bdfea7-4d76-46f6-ad65-7451c5237760",
        "apiKey": "09bdfea7-4d76-46f6-ad65-7451c5237760"
    },
    {
        "idnumber": "100",
        "id": "r8767252303ca6c",
        "token": "eb8453de-91bd-45bb-b857-f91cd119775e",
        "apiKey": "eb8453de-91bd-45bb-b857-f91cd119775e"
    }
];

// Map status pro React
const mapStatus = (rawStatus) => {
    if (rawStatus === 'connected') return 'open';
    if (rawStatus === 'disconnected') return 'close';
    return 'connecting';
};

// Fetch timeout
const fetchWithTimeout = async (url, options, timeout = 10000) => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);
    const response = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return response;
};

// getAvailableInstanceExcluding
async function getAvailableInstanceExcluding(excludedIds = []) {
    console.log('Buscando instância DESCONECTADA...');
    try {
        const url = `${BASE_URL}/instance/all`;
        const response = await fetchWithTimeout(url, {
            method: 'GET',
            headers: { 'Accept': 'application/json', 'admintoken': ADMIN_TOKEN }
        });
        if (response.ok) {
            const data = await response.json();
            console.log(`Recebidas ${data.length} instâncias da API`);
            const disconnectedInstance = data.find(inst => !excludedIds.includes(inst.id) && inst.status === 'disconnected');
            if (disconnectedInstance) {
                console.log(`Instância desconectada: ${disconnectedInstance.id}`);
                return INSTANCES.find(inst => inst.id === disconnectedInstance.id) || null;
            }
            console.log('Nenhuma desconectada');
            return null;
        }
        console.error(`Erro API: ${response.status}`);
        return null;
    } catch (error) {
        console.error('Erro buscar instâncias:', error.message);
        return null;
    }
}

// /api/status
// Rota para verificar status das inst�ncias
app.get('/api/status', async (req, res) => {
    try {
        const { id, format } = req.query; // CORREÇÃO: Adiciona format aqui, caralho
        if (id) {
            // Se foi passado um id, verifica apenas essa inst�ncia
            const instance = INSTANCES.find(inst => inst.id === id);
            if (!instance) {
                return res.status(404).json({ status: 'not_found', error: 'Inst�ncia n�o encontrada' });
            }
            const url = `${BASE_URL}/instance/status`;
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'token': instance.token
                }
            });

            if (response.ok) {
                const data = await response.json();
                console.log(`Verificando status da inst�ncia ${instance.id}:`, JSON.stringify(data, null, 2));

                // Usar APENAS o instance.status, ignorar data.status.connected
                const instanceStatus = data.instance && data.instance.status;
                console.log(`Status da inst�ncia ${instance.id}: ${instanceStatus}`);

                if (instanceStatus === 'connected') {
                    res.json({ status: 'connected', instanceId: instance.id });
                } else {
                    res.json({ status: 'disconnected', error: data.message || 'N�o conectado', instanceId: instance.id });
                }
            } else {
                res.json({ status: 'disconnected', error: 'Erro ao verificar status', instanceId: instance.id });
            }
            return;
        }
        // Proxy instances-status
        const proxyUrl = `http://localhost:${port}/api/instances-status?format=${format || 'full'}`;
        console.log('Proxy URL:', proxyUrl); // Debug extra pra ver se format tá vivo
        const proxyRes = await fetch(proxyUrl);
        const proxyData = await proxyRes.json();
        res.json(proxyData);
    } catch (error) {
        console.error('Erro status:', error);
        res.status(500).json({ error: 'Erro verificar status' });
    }
});

// generateQRCode
async function generateQRCode(instance, triedInstances = []) {
    console.log('Gerando QR para instância:', instance.id);
    const url = `${BASE_URL}/instance/connect`;
    try {
        const response = await fetchWithTimeout(url, {
            method: 'POST',
            headers: { 'Accept': 'application/json', 'token': instance.token, 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone: null })
        });
        if (!response.ok) {
            const errorText = await response.text();
            if (response.status === 409) {
                console.log(`Cooldown ${instance.id}, próxima...`);
                triedInstances.push(instance.id);
                const next = await getAvailableInstanceExcluding(triedInstances);
                if (next) return await generateQRCode(next, triedInstances);
                return { error: 'Cooldown total, 2min.', cooldown: true };
            }
            throw new Error(`HTTP ${response.status}: ${errorText}`);
        }
        const data = await response.json();
        const qrcode = data.qrcode || (data.instance?.qrcode);
        if (qrcode?.trim()) {
            const qrData = qrcode.includes('data:image') ? qrcode : `data:image/png;base64,${qrcode}`;
            return { qrcode: qrData, instanceId: instance.id };
        }
        throw new Error('QR não achado');
    } catch (error) {
        console.error('Erro QR:', error.message);
        throw error;
    }
}

// /api/qrcode
app.get('/api/qrcode', async (req, res) => {
    const start = Date.now();
    try {
        const instance = await getAvailableInstanceExcluding();
        if (!instance) return res.status(400).json({ error: 'Nenhuma disponível QR', details: 'Todas conectadas/tokens podres. Admin.' });
        const result = await generateQRCode(instance);
        if (result.error && result.cooldown) return res.status(400).json({ error: 'Cooldown', details: result.error });
        console.log(`QR em ${Date.now() - start}ms`);
        res.json(result);
    } catch (error) {
        console.error(`Erro ${Date.now() - start}ms:`, error);
        res.status(500).json({ error: 'Erro QR', details: error.message });
    }
});

// /api/debug-instances (protegida)
app.get('/api/debug-instances', basicAuth, async (req, res) => {
    try {
        const results = [];
        for (const instance of INSTANCES) {
            try {
                const url = `${BASE_URL}/instance/status`;
                const response = await fetchWithTimeout(url, {
                    method: 'GET',
                    headers: { 'Accept': 'application/json', 'token': instance.token }
                });
                const status = response.status;
                const data = response.ok ? await response.json() : null;
                let connectionStatus = 'unknown';
                let isConnected = false;
                if (data) {
                    connectionStatus = data.instance?.status || data.status || 'unknown';
                    isConnected = connectionStatus === 'connected' || data.status?.connected === true;
                }
                results.push({
                    id: instance.id, idnumber: instance.idnumber, httpStatus: status,
                    connectionStatus, isConnected, data, error: status !== 200 ? `HTTP ${status}` : null
                });
            } catch (err) {
                results.push({ id: instance.id, idnumber: instance.idnumber, httpStatus: 'error', connectionStatus: 'error', isConnected: false, error: err.message });
            }
        }
        res.json({ instances: results });
    } catch (error) {
        res.status(500).json({ error: 'Erro verificar instâncias' });
    }
});

// /api/instance-status
app.get('/api/instance-status', async (req, res) => {
    try {
        const instance = await getAvailableInstanceExcluding();
        if (!instance) return res.status(400).json({ error: 'Todas conectadas' });
        const url = `${BASE_URL}/instance/status`;
        const response = await fetchWithTimeout(url, {
            method: 'GET', headers: { 'Accept': 'application/json', 'token': instance.token }
        });
        if (response.status === 401) return res.status(401).json({ error: 'Token inválido' });
        if (response.status === 404) return res.status(404).json({ error: 'Instância não encontrada' });
        if (!response.ok) return res.status(response.status).json({ error: `HTTP ${response.status}` });
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Erro status:', error);
        res.status(500).json({ error: 'Erro interno' });
    }
});

// /api/disconnect
app.post('/api/disconnect', async (req, res) => {
    try {
        const instance = INSTANCES[0];
        const url = `${BASE_URL}/instance/logout`;
        const response = await fetchWithTimeout(url, {
            method: 'POST', headers: { 'Accept': 'application/json', 'token': instance.token, 'Content-Type': 'application/json' }
        });
        if (response.ok) {
            const data = await response.json();
            res.json({ success: true, message: 'Desconectada' });
        } else {
            const errorData = await response.text();
            res.status(400).json({ error: 'Erro desconectar', details: errorData });
        }
    } catch (error) {
        res.status(500).json({ error: 'Erro interno' });
    }
});

// /api/instance-connect
app.post('/api/instance-connect', async (req, res) => {
    try {
        const instance = await getAvailableInstanceExcluding();
        if (!instance) return res.status(400).json({ error: 'Todas conectadas' });
        const url = `${BASE_URL}/instance/connect`;
        const response = await fetchWithTimeout(url, {
            method: 'POST', headers: { 'Accept': 'application/json', 'token': instance.token, 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone: null, webhook: "", webhookByEvents: false, events: ["message", "status", "connection"] })
        });
        if (response.status === 401) return res.status(401).json({ error: 'Token inválido' });
        if (response.status === 404) return res.status(404).json({ error: 'Instância não encontrada' });
        if (response.status === 409) return res.status(409).json({ error: 'Conexão andamento, 2min' });
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Erro interno' });
    }
});

// /webhook
app.post('/webhook', async (req, res) => {
    try {
        const evento = req.body;
        console.log('Webhook:', JSON.stringify(evento, null, 2));
        if (evento.type === 'message') console.log('Nova msg:', { from: evento.from, message: evento.message, timestamp: evento.timestamp });
        else if (evento.type === 'status') console.log('Status:', evento.status);
        else if (evento.type === 'connection') console.log('Conexão:', evento.status);
        res.status(200).json({ received: true });
    } catch (error) {
        console.error('Erro webhook:', error);
        res.status(500).json({ error: 'Erro processar webhook' });
    }
});

// /api/config-webhook
app.post('/api/config-webhook', async (req, res) => {
    try {
        const webhookUrl = `${req.protocol}://${req.get('host')}/webhook`;
        const url = `${BASE_URL}/webhook/set`;
        const response = await fetchWithTimeout(url, {
            method: 'POST', headers: { 'Accept': 'application/json', 'token': INSTANCES[0].token, 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: webhookUrl, events: ['message', 'status', 'connection'] })
        });
        const data = await response.json();
        if (response.ok) res.json({ success: true, message: 'Webhook ok' });
        else throw new Error(data.message || 'Erro webhook');
    } catch (error) {
        console.error('Erro config:', error);
        res.status(500).json({ error: 'Erro configurar', details: error.message });
    }
});

// /api/instances-status (pública, pro React)
app.get('/api/instances-status', async (req, res) => {
    const format = req.query.format || 'full';
    console.log(`Status instâncias (formato: ${format})...`);
    try {
        const url = `${BASE_URL}/instance/all`;
        const response = await fetchWithTimeout(url, {
            method: 'GET',
            headers: { 'Accept': 'application/json', 'admintoken': ADMIN_TOKEN }
        });
        if (!response.ok) {
            console.error(`Erro API: ${response.status}`);
            return res.status(response.status).json({ error: `API ${response.status}`, message: 'Não rolou status' });
        }
        const data = await response.json();
        console.log(`Recebidas ${data.length}`);
        const results = data.map(inst => {
            let status = 'unknown';
            if (inst.status) status = inst.status;
            else if (inst.connected !== undefined) status = inst.connected ? 'connected' : 'disconnected';
            else if (inst.connectionStatus) status = inst.connectionStatus;
            const base = {
                id: inst.id,
                idnumber: inst.idnumber || 'N/A',
                name: inst.name || inst.idnumber || 'N/A',
                status: format === 'simple' ? mapStatus(status) : status,
                profileName: inst.profileName || 'N/A',
                owner: inst.owner || 'N/A',
                isBusiness: inst.isBusiness || false,
                plataform: inst.plataform || 'N/A',
                data: inst
            };
            return format === 'simple' ? { id: base.id, status: base.status } : base;
        });
        res.json({ instances: results });
    } catch (error) {
        if (error.name === 'AbortError') return res.status(408).json({ error: 'Timeout' });
        console.error('Erro geral:', error);
        res.status(500).json({ error: 'Erro status instâncias' });
    }
});

// /api/status-token
app.get('/api/status-token', async (req, res) => {
    try {
        const { token } = req.headers;
        if (!token) return res.status(400).json({ error: 'Token não fornecido', message: 'Header token obrigatório' });
        const url = `${BASE_URL}/instance/status`;
        const response = await fetchWithTimeout(url, {
            method: 'GET', headers: { 'Accept': 'application/json', 'token': token }
        });
        if (response.ok) {
            const data = await response.json();
            res.json({ success: true, status: data.status, data });
        } else {
            const errorData = await response.text();
            res.status(response.status).json({ success: false, error: 'Erro status', details: errorData });
        }
    } catch (error) {
        console.error('Erro token:', error);
        res.status(500).json({ success: false, error: 'Erro interno', details: error.message });
    }
});

// /api/test-instance/:id (protegida)
app.get('/api/test-instance/:id', basicAuth, async (req, res) => {
    try {
        const instanceId = req.params.id;
        const instance = INSTANCES.find(inst => inst.id === instanceId);
        if (!instance) return res.status(404).json({ error: 'Instância não encontrada' });
        const url = `${BASE_URL}/instance/status`;
        const response = await fetchWithTimeout(url, {
            method: 'GET', headers: { 'Accept': 'application/json', 'token': instance.token }
        });
        if (response.ok) {
            const data = await response.json();
            res.json({ instanceId, status: response.status, data });
        } else {
            const errorText = await response.text();
            res.status(response.status).json({ instanceId, status: response.status, error: errorText });
        }
    } catch (error) {
        console.error('Erro teste:', error);
        res.status(500).json({ error: error.message });
    }
});

// Serve files
app.get('/admin.html', basicAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'admin.html'));
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Servidor 𝙸𝚖𝚙𝚎𝚛𝚒𝚞𝚖 𝚂𝚎𝚗𝚍𝚎𝚛 em http://0.0.0.0:${port}`);
});