/*
 * Copyright (c) 2024 by frostime. All Rights Reserved.
 * @Author       : frostime
 * @Date         : 2024-04-05 21:27:55
 * @FilePath     : /yaml-plugin.js
 * @LastEditTime : 2024-04-05 22:53:34
 * @Description  : 去妮玛的 json 格式，我就是要用 yaml 写 i18n
 */
// plugins/vite-plugin-parse-yaml.js
import fs from 'fs';
import * as yaml from 'js-yaml';
import { resolve } from 'path';

/**
 * @param {{ inDir?: string, outDir?: string }} [options]
 * @returns {import('vite').Plugin}
 */
export default function vitePluginYamlI18n(options = {}) {
    // Default options with a fallback
    const DefaultOptions = {
        inDir: 'src/i18n',
        outDir: 'dist/i18n',
    };

    const finalOptions = { ...DefaultOptions, ...options };

    return {
        name: 'vite-plugin-yaml-i18n',
        buildStart() {
            console.log('🌈 Parse I18n: YAML to JSON..');
            const inDir = finalOptions.inDir;
            const outDir = finalOptions.outDir

            if (!fs.existsSync(outDir)) {
                fs.mkdirSync(outDir, { recursive: true });
            }

            //Parse yaml file, output to json
            const files = fs.readdirSync(inDir);
            for (const file of files) {
                if (file.endsWith('.yaml') || file.endsWith('.yml')) {
                    console.log(`-- Parsing ${file}`)
                    //检查是否有同名的json文件
                    const jsonFile = file.replace(/\.(yaml|yml)$/, '.json');
                    if (files.includes(jsonFile)) {
                        console.log(`---- File ${jsonFile} already exists, skipping...`);
                        continue;
                    }
                    try {
                        const filePath = resolve(inDir, file);
                        const fileContents = fs.readFileSync(filePath, 'utf8');
                        const parsed = yaml.load(fileContents);
                        const jsonContent = JSON.stringify(parsed, null, 2);
                        const outputFilePath = resolve(outDir, file.replace(/\.(yaml|yml)$/, '.json'));
                        console.log(`---- Writing to ${outputFilePath}`);
                        fs.writeFileSync(outputFilePath, jsonContent);
                    } catch (error) {
                        const message = error instanceof Error ? error.message : String(error);
                        this.error(`---- Error parsing YAML file ${file}: ${message}`);
                    }
                }
            }

            // 兼容别名：思源原生 locale 文件名是 zh_CN.json / en_US.json，源目录沿用
            // zh-CN.json / en.json 作为唯一权威。构建时按内容生成别名副本，不手工维护第二份源。
            const localeAliases = [
                ['zh-CN.json', 'zh_CN.json'],
                ['en.json', 'en_US.json'],
            ];
            for (const [sourceName, aliasName] of localeAliases) {
                const sourcePath = resolve(inDir, sourceName);
                if (!fs.existsSync(sourcePath)) continue;
                const outputFilePath = resolve(outDir, aliasName);
                fs.copyFileSync(sourcePath, outputFilePath);
                console.log(`-- Aliasing ${sourceName} -> ${aliasName}`);
            }
        },
    };
}
