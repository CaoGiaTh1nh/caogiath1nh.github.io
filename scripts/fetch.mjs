// `npm run fetch`: runs scripts/FetchContent.py with whichever Python 3 this
// machine has. The interpreter goes by different names per OS — `python3` on
// macOS/Linux, `python` or the `py` launcher on Windows, where `python3` can
// also be a Microsoft Store shortcut that only prints an install hint — so
// each candidate is actually run before it is trusted.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./FetchContent.py', import.meta.url));
const candidates = [
	['python3'],
	['python'],
	['py', '-3'],
];

const works = ([cmd, ...args]) => {
	const probe = spawnSync(cmd, [...args, '-c', 'import sys; print(sys.version_info[0])'], { encoding: 'utf8' });
	return probe.status === 0 && probe.stdout.trim() === '3';
};

const python = candidates.find(works);
if (!python) {
	console.error('Python 3 was not found. Install it from https://www.python.org/downloads/ and run `pip install -r requirements.txt`.');
	process.exit(1);
}

const [cmd, ...args] = python;
const run = spawnSync(cmd, [...args, script], { stdio: 'inherit' });
process.exit(run.status ?? 1);
